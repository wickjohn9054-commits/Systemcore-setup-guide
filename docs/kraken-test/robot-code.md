---
sidebar_position: 5
title: "Path B: Robot Code"
description: Drive the Kraken X60 with a VoltageOut request from a 2027 OpMode on Systemcore.
---

# Path B: VoltageOut from Robot Code

Add the **Phoenix 6 vendordep for 2027** to the project (WPILib: *Manage Vendor Libraries*), then create the motor and a `VoltageOut` request.

:::caution Check the 2027 CTRE docs

The pattern below is the standard Phoenix 6 Java API. On Systemcore the constructor's bus argument uses a **`CANPort`** in 2027, so replace the placeholder after checking CTRE's 2027 docs. Class names may also change for the 2027 release.

:::

```java title="KrakenTest.java (illustrative)"
// KrakenTest OpMode (illustrative - check class names for the 2027 release)
import com.ctre.phoenix6.hardware.TalonFX;
import com.ctre.phoenix6.controls.VoltageOut;
import com.ctre.phoenix6.controls.NeutralOut;

public class KrakenTest extends PeriodicOpMode {
  // highlight-next-line
  private final TalonFX motor = new TalonFX(1 /* CAN ID; add bus/CANPort per 2027 docs */);
  private final VoltageOut request = new VoltageOut(0).withEnableFOC(false);

  public KrakenTest(Robot robot) { }

  @Override
  public void periodic() {
    motor.setControl(request.withOutput(2.0)); // volts, start low
    // Log: motor.getMotorVoltage(), motor.getVelocity(), motor.getSupplyCurrent()
  }

  @Override
  public void close() {
    motor.setControl(new NeutralOut());
  }
}
```

### What the code does

- `TalonFX(1)` addresses the Kraken's built-in controller at CAN ID 1 (add the 2027 bus / `CANPort` argument).
- `VoltageOut(0).withEnableFOC(false)` builds an open-loop voltage request.
- `periodic()` commands **2.0 V** every loop.
- `close()` sends `NeutralOut` so the motor coasts or brakes per its neutral mode when the OpMode ends.

## Run it

1. **Deploy.** Build and deploy to the Systemcore (USB, Ethernet or Wi-Fi). Open Elastic or AdvantageScope for data.
2. **Enable.** Select the OpMode on the Driver Station and **enable only when the area is clear**.
3. **Step up.** Confirm the shaft spins slowly, then raise the commanded voltage in steps (for example **2, 4, 6 V**). Watch supply current; with no load it should stay small.
4. **Reverse and stop.** Test the reverse direction with a negative voltage, then **disable**; the shaft should coast to a stop (NeutralOut).

Next: [Results and troubleshooting](/kraken-test/results).
