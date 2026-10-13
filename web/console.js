import { dateTime, shekels } from "./format.js";

const parcels = await (await fetch("/api/parcels")).json();
const body = document.querySelector("#parcels");

for (const parcel of parcels) {
  const row = body.insertRow();
  const cells = [
    parcel.id + (parcel.chilled ? " (chilled)" : ""),
    parcel.recipient,
    parcel.status,
    parcel.compartmentId ?? "-",
    parcel.waiting ?? "-",
    dateTime(parcel.pickupDeadline),
    shekels(parcel.storageFee),
  ];
  for (const text of cells) row.insertCell().textContent = text;
}
