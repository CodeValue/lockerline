import { dateTime, shekels } from "./format.js";

const token = location.pathname.split("/").pop();
const el = (id) => document.getElementById(id);

const messages = {
  inbound: "On its way to the locker.",
  waitlisted: "Waiting for a free compartment.",
  ready: "Ready for you.",
  collected: "Collected. Enjoy!",
  expired: "The pickup time has passed. The parcel is going back to the sender.",
};

function show(parcel) {
  el("greeting").textContent = `Hi ${parcel.firstName}`;
  el("compartment").textContent = parcel.compartmentId ?? "-";
  el("message").textContent = messages[parcel.status];
  el("deadline").textContent = dateTime(parcel.pickupDeadline);
  el("fee").textContent = shekels(parcel.storageFee);
  el("collect").hidden = parcel.status !== "ready";
}

const load = async () => show(await (await fetch(`/api/pickup/${token}`)).json());

el("collect").addEventListener("click", async () => {
  await fetch(`/api/pickup/${token}/collect`, { method: "POST" });
  await load();
});

await load();
