interface PatientDocument {
  title: string;
  href?: string;
  opensInNewTab?: boolean;
}

export const patientDocuments: readonly PatientDocument[] = [
  {
    title: "New Patient Information Form",
    href: "https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93aee3b3837c09e7d664/1678480303148/New_Patient_Information_Form.pdf",
    opensInNewTab: true,
  },
  {
    title: "Medical History Form",
    href: "https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93c05bbc085386534b3c/1678480321039/Medical_History_Form.pdf",
  },
  {
    title: "Records Release Form",
    href: "https://static1.squarespace.com/static/63ac95d0d805315f7b929d85/t/640b93daf436401f3dcd9e9a/1678480347541/Records_Release.pdf",
  },
  { title: "HIPPA Notice of Privacy Practices" },
  { title: "Apollonia Plan" },
];
