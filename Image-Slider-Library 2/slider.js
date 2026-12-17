class ImageSlider {
  constructor() {
    this.track = document.querySelector("#sliderTrack");
    this.dotsContainer = document.querySelector("#sliderDots");
    this.prevButton = document.querySelector("#prevButton");
    this.nextButton = document.querySelector("#nextButton");
    this.originalSlides = Array.from(this.track.children);
    this.count = this.originalSlides.length;
    this.index = 1;
    this.isMoving = false;

    // Clone the first and last slides to create an infinite loop.
    this.track.prepend(this.originalSlides[this.count - 1].cloneNode(true));
    this.track.append(this.originalSlides[0].cloneNode(true));
    this.slides = Array.from(this.track.children);

    this.createDots();
    this.bindEvents();
    this.update(false);
  }

  createDots() {
    this.originalSlides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        if (!this.isMoving) this.goTo(i + 1);
      });
      this.dotsContainer.appendChild(dot);
    });
    this.dots = Array.from(this.dotsContainer.children);
  }

  bindEvents() {
    this.nextButton.addEventListener("click", () => this.goTo(this.index + 1));
    this.prevButton.addEventListener("click", () => this.goTo(this.index - 1));
    this.track.addEventListener("transitionend", () => {
      this.isMoving = false;
      if (this.index === 0) {
        this.index = this.count;
        this.update(false);
      } else if (this.index === this.count + 1) {
        this.index = 1;
        this.update(false);
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") this.goTo(this.index + 1);
      if (event.key === "ArrowLeft") this.goTo(this.index - 1);
    });
    window.addEventListener("resize", () => this.update(false));
  }

  goTo(index) {
    if (this.isMoving) return;
    this.index = index;
    this.isMoving = true;
    this.update(true);
  }

  update(animate = true) {
    this.track.style.transition = animate ? "" : "none";
    this.track.style.transform = `translate3d(${-this.index * 100}%, 0, 0)`;
    const active = (this.index - 1 + this.count) % this.count;
    this.dots.forEach((dot, i) => {
      dot.setAttribute("aria-current", String(i === active));
    });
    if (!animate) requestAnimationFrame(() => {
      this.track.style.transition = "";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => new ImageSlider());
