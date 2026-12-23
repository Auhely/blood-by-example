# Blood by Example

**English** · [Español](README.es.md)

Learn [Blood](https://github.com/anomalyco/blood) in 20 small programs from [Auhely Labs](https://github.com/Auhely). Predict the output, run the code, then change one thing. Each lesson has tests and a challenge.

**[Start with a greeting](examples/hello/README.md)** · [Count distinct devices](examples/devices/README.md) · [Simulate a server failure](examples/replicas/README.md)

**[Blood for Agents](agents/README.md)** · [Find code by task](agents/index.json) · [Troubleshoot an error](agents/pitfalls.md)

## Run your first example

Use [Blood 0.0.19](https://github.com/anomalyco/blood/releases/tag/v0.0.19) on your PATH. Blood is in pre-alpha. Other versions may behave differently.

```sh
git clone https://github.com/Auhely/blood-by-example.git
cd blood-by-example
blood --version
blood run hello.main
blood test hello
```

Expect `Hello, Barranquilla!` and one passing test. Every command in the lessons runs from the repository root.

## First programs

| # | Lesson | Concept |
| --- | --- | --- |
| 01 | [Who gets the greeting?](examples/hello/README.md) | Functions and strings |
| 02 | [How long is 125 seconds?](examples/duration/README.md) | Tuples and division |
| 03 | [Is 100 ms fast or slow?](examples/latency/README.md) | Conditions and boundaries |
| 04 | [Can you walk in at closing time?](examples/hours/README.md) | Boolean logic |

## Loops and collections

| # | Lesson | Concept |
| --- | --- | --- |
| 05 | [When should we stop retrying?](examples/retries/README.md) | Loops and `break` |
| 06 | [Which labels are blank?](examples/labels/README.md) | Strings and `continue` |
| 07 | [Which jobs are still pending?](examples/queue/README.md) | Vectors and filtering |
| 08 | [Why do 202 alerts mean 200 devices?](examples/devices/README.md) | Maps and unique keys |

## Modeling data and ownership

| # | Lesson | Concept |
| --- | --- | --- |
| 09 | [What priority does a new ticket get?](examples/tickets/README.md) | Struct defaults |
| 10 | [Has the parcel arrived?](examples/states/README.md) | Enums and `match` |
| 11 | [Can we keep the original draft?](examples/copy/README.md) | Ownership and `clone` |
| 12 | [How many messages did we clear?](examples/unread/README.md) | Mutable borrows |

## Missing values, errors and files

| # | Lesson | Concept |
| --- | --- | --- |
| 13 | [Is slot zero free or missing?](examples/search/README.md) | `Option` and early returns |
| 14 | [Is an empty quantity the same as zero?](examples/quantities/README.md) | Typed failures and `catch` |
| 15 | [What should happen at 101 percent?](examples/percent/README.md) | Refinement types |
| 16 | [Can you test a file without touching the disk?](examples/pagesize/README.md) | Effects and `MemFs` |

## JSON, clocks and concurrency

| # | Lesson | Concept |
| --- | --- | --- |
| 17 | [Can a sensor reading survive a JSON round trip?](examples/readings/README.md) | JSON and `@derive` |
| 18 | [Does a deadline expire exactly on time?](examples/clock/README.md) | Fixed clocks |
| 19 | [Which result comes first when we need both?](examples/parallel/README.md) | Concurrent tasks with `all` |
| 20 | [What if the fastest server fails?](examples/replicas/README.md) | `race` and `race_ok` |

## Check all 20 examples

Run `blood check` and `blood test`. The examples use only the standard library and synthetic data. The file example runs in memory and the concurrency examples simulate time. Tested on macOS arm64.

[Contribute a lesson](CONTRIBUTING.md) · [Official examples](https://github.com/anomalyco/blood/tree/v0.0.19/examples) · [MIT license](LICENSE)
