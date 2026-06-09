export interface Doctor {
  name: string;
  regNo: string;
}

/**
 * Final list of doctors authorised to sign discharge summaries.
 * A discharge summary is signed by three of these doctors.
 */
export const DOCTORS: Doctor[] = [
  { name: "Dr Sanjay", regNo: "141416" },
  { name: "Dr Solomon", regNo: "123549" },
  { name: "Dr ANANDHA KRISHNAN", regNo: "154102" },
  { name: "Dr vishal Viswanathan", regNo: "127579" },
  { name: "Dr.vaishnudevarajan", regNo: "163721" },
  { name: "Dr. ASHWINKUMAR SS", regNo: "157299" },
  { name: "Dr.Samrobinson.J", regNo: "136339" },
  { name: "Dr Busala Srikar", regNo: "102983" },
  { name: "Dr Kishore Kathi", regNo: "173869" },
  { name: "Dr. Rudrala Bhanu Sairam", regNo: "174086" },
  { name: "Dr Sakthivel M", regNo: "157053" },
  { name: "Dr Rufus Ranjitsingh Edwin", regNo: "105759" },
  { name: "Dr.Maddi chandra Deepika", regNo: "118240" },
  { name: "Dr Maniselvi", regNo: "42991" },
  { name: "Dr Muthuraman", regNo: "60266" },
];
