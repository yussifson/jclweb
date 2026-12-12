export type CompanyRegistration = {
  registry: string;
  number: string;
};

export type Professional = {
  role: string;
  name: string;
  body: string;
  licenceNumber: string;
};

export type Verification = {
  companyRegistration: CompanyRegistration;
  professionals: Professional[];
};

export const VERIFICATION: Verification = {
  // JCL to fill with a REAL value; leave blank to hide. Never enter a number you cannot evidence.
  companyRegistration: {
    registry: 'Office of the Registrar of Companies, Ghana',
    number: '',
  },
  // JCL to fill with a REAL value; leave blank to hide. Never enter a number you cannot evidence.
  professionals: [
    // { role: "Licensed Surveyor", name: "", body: "", licenceNumber: "" },
    // { role: "Quantity Surveyor", name: "", body: "", licenceNumber: "" },
    // { role: "Architect",        name: "", body: "", licenceNumber: "" },
  ],
};
