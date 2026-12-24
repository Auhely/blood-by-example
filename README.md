# Blood by Example

**English** · [Español](README.es.md)

Learn [Blood](https://github.com/anomalyco/blood) in 40 runnable examples from [Auhely Labs](https://github.com/Auhely). Predict the output, run the code, then change one thing. Each lesson has tests and a challenge.

**[01–20 · Start here](examples/hello/README.md)** · **[21–40 · Advanced examples](advanced/README.md)**

**[Blood for Agents](agents/README.md)** · [Find code by task](agents/index.json) · [Troubleshoot an error](agents/pitfalls.md) · [BFA changelog](CHANGELOG.md)

## Run your first example

Use [Blood 0.0.22](https://github.com/anomalyco/blood/releases/tag/v0.0.22) on your PATH. Blood is in pre-alpha. Other versions may behave differently.

```sh
git clone https://github.com/Auhely/blood-by-example.git
cd blood-by-example
blood --version
blood run hello.main
blood test hello
```

Expect `Hello, Barranquilla!` and one passing test. Run lessons 01–20 from this directory. Lessons 21–40 each have their own package directory.

## Find and check one lesson

Get [Blood for Agents v0.4.0](https://github.com/Auhely/blood-by-example/releases/tag/v0.4.0). On Linux, [choose the native installer](agents/README.md#install-the-bfa-command) for ARM64 or AMD64. It includes the lessons and can download Blood if needed. On Apple Silicon, use the source package with Xcode Command Line Tools.

If you use v0.2.0, reinstall to get the `update` command. To install v0.4.0 with Blood 0.0.22 on your PATH, run these commands from the root of a trusted checkout.

```sh
blood run install.blood
export PATH="$HOME/.local/bin:$PATH"
bfa
bfa doctor
bfa find "cancel a slow request"
bfa lesson deadline
```

With `~/.local/bin` on your `PATH`, you can use `bfa` from any directory. You can also run the verifier directly from the repository root.

To query inventory in memory, search for the task in English or Spanish.

```sh
blood run agents/check.blood -- find inventory sqlite
```

The result points to [lesson 34](advanced/inventory/README.md) and its function `inventory.available`. Use the lesson number or package name to run its tests and compare the output with both guides.

```sh
blood run agents/check.blood -- lesson 34
```

`lesson inventory` selects the same example. Search works locally. Checking a lesson with dependencies requires network access for the initial download.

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

## Advanced examples · 21–40

Each advanced example is a standalone package. [Open the advanced index](advanced/README.md) for the full list and prerequisites.

- [21–25 · Types, services and tests](advanced/hotkey/README.md)
- [26–30 · Scheduling and resilience](advanced/deadline/README.md)
- [31–35 · Network protocols and data](advanced/healthcheck/README.md)
- [36–40 · Interfaces, interoperability and verification](advanced/panel/README.md)

## Verify your work

Run `blood check` and `blood test` at the root for lessons 01–20. Follow each advanced lesson from its own directory. To verify both tracks with Blood, run `blood run agents/check.blood` from the root. This fetches locked dependencies and runs the programs, including a loopback HTTP exchange and a small C function. Tested on macOS arm64.

[Contribute a lesson](CONTRIBUTING.md) · [Official examples](https://github.com/anomalyco/blood/tree/v0.0.22/examples) · [MIT license](LICENSE)
