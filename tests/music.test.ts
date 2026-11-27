import { test } from "node:test";
import assert from "node:assert/strict";
import { USER_PLAYLIST_ID, extractPlaylistId } from "../src/content/music";

test("music configuration extracts YouTube playlist IDs accurately", () => {
  assert.equal(USER_PLAYLIST_ID, "PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v");

  // YouTube Music URL
  assert.equal(
    extractPlaylistId("https://music.youtube.com/playlist?list=PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v"),
    "PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v"
  );

  // Standard YouTube URL
  assert.equal(
    extractPlaylistId("https://www.youtube.com/playlist?list=PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v"),
    "PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v"
  );

  // Direct Playlist ID
  assert.equal(
    extractPlaylistId("PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v"),
    "PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v"
  );

  // Invalid inputs
  assert.equal(extractPlaylistId(""), null);
  assert.equal(extractPlaylistId("invalid"), null);
});
