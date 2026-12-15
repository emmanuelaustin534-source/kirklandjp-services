"use client";

/**
 * Keeps no more than MAX_PLAYING background videos playing at once on a page.
 * When a third video wants to play, the one that started first is paused.
 */
const MAX_PLAYING = 2;

const playing: HTMLVideoElement[] = [];

function remove(video: HTMLVideoElement) {
  const index = playing.indexOf(video);
  if (index !== -1) playing.splice(index, 1);
}

export function requestPlay(video: HTMLVideoElement): void {
  remove(video);
  while (playing.length >= MAX_PLAYING) {
    const oldest = playing.shift();
    oldest?.pause();
  }
  playing.push(video);
  const promise = video.play();
  if (promise !== undefined) {
    promise.catch(() => {
      // Autoplay can be blocked. The poster stays visible, which is fine.
      remove(video);
    });
  }
}

export function requestPause(video: HTMLVideoElement): void {
  remove(video);
  video.pause();
}

export function release(video: HTMLVideoElement): void {
  remove(video);
}
