// Creating one costs nothing, the sound is fetched when played or preloaded.
export default class BlippAudio {
  private static lastPlayedAudio: HTMLAudioElement | null = null;
  private static uninitializedAudio: HTMLAudioElement[] = [];

  // This needs to be called in connection to user interaction on iOS
  // to allow for free playback later
  static initAll() {
    if (BlippAudio.uninitializedAudio.length) {
      BlippAudio.uninitializedAudio.forEach((audio) => {
        audio.play().catch(() => {});
        audio.pause();
        audio.currentTime = 0;
      });

      BlippAudio.uninitializedAudio = [];
    }
  }

  private url: string;
  private htmlAudio?: HTMLAudioElement;

  constructor(url: string) {
    this.url = url;
  }

  preload() {
    // Audio only works in browser context
    if (this.htmlAudio || typeof window === "undefined") return;
    this.htmlAudio = new Audio(this.url);
    this.htmlAudio.preload = "auto";
    BlippAudio.uninitializedAudio.push(this.htmlAudio);
  }

  play() {
    this.preload();
    if (this.htmlAudio) {
      if (BlippAudio.lastPlayedAudio && !BlippAudio.lastPlayedAudio.paused) {
        BlippAudio.lastPlayedAudio.pause();
        BlippAudio.lastPlayedAudio.currentTime = 0;
      }
      BlippAudio.lastPlayedAudio = this.htmlAudio;
      this.htmlAudio.currentTime = 0.01;
      // A sound that cannot be played should not matter for the blipp.
      this.htmlAudio.play().catch(() => {});
    }
  }
}
