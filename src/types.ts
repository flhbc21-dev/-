/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TikTokAuthor {
  id: string;
  unique_id: string;
  nickname: string;
  avatar: string;
}

export interface TikTokMusicInfo {
  id: string;
  title: string;
  play: string;
  author: string;
  cover: string;
  duration?: number;
}

export interface TikTokVideoData {
  id: string;
  title: string;
  cover: string;
  origin_cover: string;
  play: string;        // No watermark video url
  wmplay: string;      // Watermarked video url
  size: number;
  wm_size: number;
  music: string;       // Audio download url
  music_info?: TikTokMusicInfo;
  play_count: number;
  digg_count: number;
  comment_count: number;
  share_count: number;
  download_count: number;
  author: TikTokAuthor;
  images?: string[];   // For slide show videos
  duration?: number;
}

export interface DownloadHistoryItem {
  id: string;
  title: string;
  authorNickname: string;
  authorUsername: string;
  authorAvatar: string;
  cover: string;
  playUrl: string;
  downloadedAt: string;
}
