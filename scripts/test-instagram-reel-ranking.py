import argparse
import importlib.util
from datetime import datetime
from pathlib import Path
import json
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("ranking", Path(__file__).with_name("update-instagram-reel-ranking.py"))
ranking = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ranking)

NOW = datetime.fromisoformat("2026-12-03T15:00:00+09:00")


def media(id_, date, product_type="REELS"):
    return {"id": str(id_), "media_product_type": product_type,
            "permalink": f"https://www.instagram.com/reel/r{id_}/", "timestamp": date}


def fixture(path, **params):
    if path == "me":
        return {"user_id": "123", "username": "itzukan"}
    if path == "123/media":
        if params.get("after"):
            return {"data": [media(3, "2026-09-10T00:00:00Z"), media(4, "2026-06-03T00:00:00Z")]}
        assert "caption" in params["fields"].split(",")
        return {"data": [
                    {**media(1, "2026-11-27T00:00:00+0000"),
                     "caption": "\n━━━━\nDNSとは？\n解説の本文\n#IT図鑑"},
                    media(2, "2026-11-04T00:00:00Z"),
                ],
                "paging": {"next": "next page", "cursors": {"after": "page2"}}}
    id_ = int(path.split("/")[0])
    return {"data": [{"name": "views", "values": [{"value": id_ * 10}]}]}


class RankingTest(unittest.TestCase):
    def test_windows_and_sort(self):
        result = ranking.rankings(fixture, NOW)["periods"]
        self.assertEqual([r["views"] for r in result["week"]["items"]], [10])
        self.assertEqual([r["views"] for r in result["month"]["items"]], [20, 10])
        self.assertEqual([r["views"] for r in result["sixMonths"]["items"]], [30, 20, 10])
        self.assertEqual(result["sixMonths"]["from"], "2026-06-04")
        self.assertEqual(result["week"]["items"][0]["title"], "DNSとは？")
        self.assertNotIn("title", result["month"]["items"][0])

    def test_success_then_api_failure_preserves_exact_bytes(self):
        def fail_partway(path, **params):
            if path == "2/insights":
                raise TimeoutError("fixture interrupted")
            return fixture(path, **params)

        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "ranking.json"
            ranking.refresh(output, fixture, NOW)
            old = output.read_bytes()
            self.assertEqual(json.loads(old)["account"], "itzukan")
            with self.assertRaises(TimeoutError):
                ranking.refresh(output, fail_partway, NOW)
            self.assertEqual(output.read_bytes(), old)
            self.assertEqual(list(Path(directory).iterdir()), [output])

    def test_rejects_wrong_account(self):
        with self.assertRaisesRegex(ValueError, "not @itzukan"):
            ranking.rankings(lambda *args, **kw: {"user_id": "123", "username": "another"}, NOW)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--preview-output", type=Path)
    args = parser.parse_args()
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(RankingTest)
    result = unittest.TextTestRunner().run(suite)
    if not result.wasSuccessful():
        raise SystemExit(1)
    if args.preview_output:
        ranking.refresh(args.preview_output, fixture, NOW)
