![Prashant Ambati · Software Engineering · IIT Kharagpur](assets/profile.svg)

**[Explore 20 live demos ↗](https://prashant-ambati.github.io/Prashant-ambati/)** &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/prashant-ambati-a9b030229/) &nbsp; · &nbsp; [Email](mailto:prashantambati26@gmail.com)

I study **Safety Engineering and Analytics at IIT Kharagpur**. I build software that lets people test a model’s assumptions for themselves. My projects range from a C++ order book to a neural network that runs entirely in the browser.

## Start with the code

### [Lattice Lab](https://github.com/Prashant-ambati/lattice-lab) · C++20 and numerical methods

How much does a hedge cost when the market moves before the order arrives? I built a replay engine that reconstructs market depth from **1,159,266 Deribit updates**. Change the order size and execution delay to see how the simulated fill price moves away from the quoted midpoint.

[Run the replay](https://prashant-ambati.github.io/lattice-lab/#replay) &nbsp; · &nbsp; [Read the order book implementation](https://github.com/Prashant-ambati/lattice-lab/blob/main/native/book.hpp) &nbsp; · &nbsp; [Inspect the benchmark](https://github.com/Prashant-ambati/lattice-lab/tree/main/native)

## More projects to try

| Project | What you can test | Demo |
| --- | --- | --- |
| [CropX](https://github.com/Prashant-ambati/CropX) | Change soil and climate inputs to see a Keras network rank 27 crop labels locally. | [Run inference](https://prashant-ambati.github.io/CropX/) |
| [Barrier Scope](https://github.com/Prashant-ambati/barrier-scope) | Allocate a limited budget across five safeguards and see how a shared failure changes the result. | [Compare safeguards](https://prashant-ambati.github.io/barrier-scope/#research) |
| [Signal Shift](https://github.com/Prashant-ambati/signal-shift) | Measure your reaction time and see whether a visual cue still helps when mistakes carry a penalty. | [Take the experiment](https://prashant-ambati.github.io/signal-shift/) |
| [Mine Change](https://github.com/Prashant-ambati/mine-change) | Compare three forecasting methods on 110 complete years of coal-mine disaster records. | [Inspect forecasts](https://prashant-ambati.github.io/mine-change/#research) |

## How I check my work

I use independent implementations to catch numerical errors. Across my three safety studies, **7,360 values** from JavaScript and C++ agreed within an absolute tolerance of `1e-9`.

I also test whether the extra complexity earns its place. In [Mine Change](https://github.com/Prashant-ambati/mine-change#can-a-simpler-model-forecast-better), a ten-year moving window beat the Bayesian change-point model on annual forecasts for 1947–1961. You can change the window and see where that conclusion holds.

**Tools I use** &nbsp; C++20 · Python · TypeScript · JavaScript · SQL · React · FastAPI · PyTorch · Docker
