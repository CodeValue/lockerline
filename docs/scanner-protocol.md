# Scanner protocol

Scanners post one JSON body per scan to `POST /scans` and expect `202`. A scanner that gets no answer in time sends the same body again.

| Field | Firmware 1.x | Firmware 2.x | Notes |
| --- | --- | --- | --- |
| `parcelId`, `type`, `deviceId` | yes | yes | |
| `scannedAt` | yes | yes | Device clock. Handhelds drift by minutes and are set by hand |
| `scanId` | no | yes | UUID made when the button is pressed |
| `bootId`, `seq` | yes | no | `seq` counts up from 1 and starts again when the device reboots; `bootId` changes on reboot |

About a fifth of the fleet is still on 1.x. The vendor stopped shipping updates for those units.
