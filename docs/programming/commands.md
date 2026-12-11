---
sidebar_position: 4
title: Commands v2 and v3
description: Command-based programming in 2027 and how Commands v3 differs from v2.
---

# Command-Based Programming in 2027

| Topic | Commands v2 | Commands v3 (Java, new) |
| --- | --- | --- |
| **Model** | Subsystems and Command objects run by the CommandScheduler | Coroutine-style commands; Mechanisms replace Subsystems |
| **Mode handling** | Manual cancel and rebind | Three scopes (command, OpMode, global); OpMode-bound commands cancel automatically |
| **State machines** | Hand-written or composed | Built-in declarative state machine API |
| **Safety** | Runtime | Compile-time checks; unsafe commands blocked while disabled |
| **Status** | Cleaned up; some classes removed | Alpha-stage; docs still being written |

:::caution Commands v3 is alpha

Commands v3 is Java only and alpha-stage; docs are still being written.

:::

## Learning resources

A curated path for learning Commands v3, from the official WPILib sources.

### Videos

| Video | Presenter | Why watch |
| --- | --- | --- |
| [WPILib Commands v3: Imperative Control with Coroutines, FIRST Championship 2026](https://www.youtube.com/watch?v=yjE1aESMoIs) ([slides PDF](https://www.chiefdelphi.com/uploads/short-url/tuRJS6Esdvg55DvQmCbvBmPvfaU.pdf)) | Sam Carlberg (WPILib) | The main Commands v3 talk, by the developer who wrote it. **Start here.** |
| [NEMC 2026: WPILib Commands v3, Imperative Control with Coroutines](https://www.youtube.com/watch?v=a2VEwqxuYTM) | Sam Carlberg (WPILib) | The same topic at the New England conference. Good as a second pass |
| [Systemcore Software: FIRST Robotics Competition, Championship 2026](https://youtu.be/Tvc8myWRXsQ) ([slides](https://drive.google.com/file/d/1bdeLa5zu7XUSfVBVGHddQMl8_L7shgmL/view)) | WPILib | The wider 2027 software changes that Commands v3 sits inside |

The Championship talk, its slides and the Q&A are discussed in the [Chief Delphi thread](https://www.chiefdelphi.com/t/wpilib-commands-v3-championship-conference/519702). All three recordings are listed in the [WPILib 2026 Championship wrap-up](https://wpilib.org/blog/2026-wpilib-championship-wrap-up).

### Official documentation

The [Commands v3 section of the WPILib docs](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/index.html) explains what Commands v3 is: actions (commands) run in response to events (triggers). Command logic is ordinary Java with loops and waits, and coroutines let many commands run at once by pausing at yield points. A suggested reading order:

| Page | What it covers |
| --- | --- |
| [How it works](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/how-it-works.html) | How coroutines and the scheduler run commands |
| [Creating commands](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/creating-commands.html) | Writing command bodies with loops and waits |
| [Lambda functions](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/lambda-functions.html) | The Java lambda syntax v3 relies on |
| [Making commands run](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/making-commands-run.html) | Scheduling and binding commands |
| [Mechanisms](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/mechanisms.html) | The v3 replacement for subsystems |
| [Triggers](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/triggers.html) | Running commands from events |
| [Scopes](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/scopes.html) | Command, OpMode and global scopes |
| [State machines](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/state-machines.html) | The declarative state machine API |
| [Structuring your project](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/structuring-your-project.html) | How to lay out a v3 robot project |
| [Telemetry](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/telemetry.html) | Seeing what commands are doing |
| [Migration guide](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/migration-guide.html) | Moving from Commands v2 |
| [Troubleshooting](https://docs.wpilib.org/en/latest/docs/software/commandbased/commands-v3/troubleshooting.html) | Common problems |

:::info Java only

Commands v3 is for Java teams. C++ and Python teams should stay on Commands v2.

:::

### Reference and examples

- [Javadoc: `org.wpilib.command3`](https://github.wpilib.org/allwpilib/docs/2027/java/org/wpilib/command3/package-summary.html). Covers `Command`, `Coroutine`, `Mechanism`, `Trigger`, and the sequential and parallel groups.
- [Commands v3 design document](https://github.com/wpilibsuite/allwpilib/blob/main/design-docs/commands-v3.md). The reasoning behind the design.
- **Example: HatchbotCmdv3** ([source](https://github.com/wpilibsuite/allwpilib/tree/v2027.0.0-alpha-8/wpilibjExamples/src/main/java/org/wpilib/examples/hatchbotcmdv3)). A direct port of the v2 Inlined Hatchbot, so it's useful to compare side by side.
- **Example: RebuiltCmdv3** ([source](https://github.com/wpilibsuite/allwpilib/tree/v2027.0.0-alpha-8/wpilibjExamples/src/main/java/org/wpilib/examples/rebuiltcmdv3)). A full swerve robot for the 2026 game, showing project structure and best practices.
- [Chief Delphi: Imperative function bodies with coroutines](https://www.chiefdelphi.com/t/wpilib-commands-v3-imperative-function-bodies-with-coroutines/500699). The original announcement and discussion.

Next: [Telemetry and tools](/programming/telemetry-and-tools).
