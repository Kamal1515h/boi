export interface PassbookData {
  // Branch Details (Left Side Top)
  branchName: string;
  branchAddress: string;
  branchPhone: string;
  branchEmail: string;
  ifscCode: string;
  micrCode: string;

  // Customer Details (Left Side Bottom)
  customerId: string;
  accountNumber: string;
  accountHolderName: string;

  // Customer Details (Right Side)
  customerAddress: string;
  modeOfOperation: string; // Operational Inst
  nomineeName: string;
  accountOpenDate: string;
  schemeDescription: string;
  schemeCode: string;
  specialChargeCode: string;

  // Footer / Static / Meta
  depositInsuranceCover: string;
  tollFreeNumber: string;
  grievanceOfficerBranch: string;
  grievanceOfficerZO: string;
}
