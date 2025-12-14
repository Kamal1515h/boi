import React, { useState } from 'react';
import { FileText, Printer, Building2, User, Phone } from 'lucide-react';
import { InputField } from './components/InputField';
import { Button } from './components/Button';
import { generatePassbookPDF } from './services/pdfGenerator';
import { PassbookData } from './types';

export default function App() {
  const [formData, setFormData] = useState<PassbookData>({
    // Defaults matching the image
    branchName: 'SAKCHI',
    branchAddress: '99, THAKURBARI ROAD, AAMBAGAN, SAKCHI, JAMSHEDPUR, JHARKHAND, 831001',
    branchPhone: '0657-2442081/2230190',
    branchEmail: 'Sakchi.Jamshedpur@bankofindia.co.in',
    ifscCode: 'BKID0004504',
    micrCode: '831013003',
    
    customerId: '315634092',
    accountNumber: '450410110022179',
    accountHolderName: '1. KAMAL KISHOR SINGH',
    
    customerAddress: 'HOUSE NO 2157 MANDI NEW BARADWARI JAMSHEDPUR PASCHIMI SINGHBHUM831001 JHARKHAND INDIA',
    modeOfOperation: 'SELF',
    nomineeName: 'ANIL KUMAR SINGH',
    accountOpenDate: '04-11-2025',
    schemeDescription: 'SAVINGS BANK GENERAL',
    schemeCode: 'SB101',
    specialChargeCode: '.',
    
    depositInsuranceCover: 'Rs 5 Lakhs',
    tollFreeNumber: '1800220229, 18001031906',
    grievanceOfficerBranch: '0657-2442081/2230190',
    grievanceOfficerZO: '______________________'
  });

  const handleInputChange = (field: keyof PassbookData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGeneratePDF = () => {
    generatePassbookPDF(formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-blue-700 rounded-full shadow-lg">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">BOI Passbook Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">
            Generates a 22cm x 9.2cm passbook front page PDF.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
          
          <form className="divide-y divide-gray-200">
            {/* Left Column Fields (Branch & Basic Customer Info) */}
            <div className="p-6 bg-white">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-700" />
                Left Side Details (Branch & Account Basic)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <InputField
                  label="Branch Name"
                  value={formData.branchName}
                  onChange={(e) => handleInputChange('branchName', e.target.value)}
                />
                <div className="md:col-span-2">
                  <InputField
                    label="Branch Address"
                    value={formData.branchAddress}
                    onChange={(e) => handleInputChange('branchAddress', e.target.value)}
                  />
                </div>
                <InputField
                  label="Branch Tel"
                  value={formData.branchPhone}
                  onChange={(e) => handleInputChange('branchPhone', e.target.value)}
                />
                <InputField
                  label="Branch Email"
                  value={formData.branchEmail}
                  onChange={(e) => handleInputChange('branchEmail', e.target.value)}
                />
                 <InputField
                  label="IFSC Code"
                  value={formData.ifscCode}
                  onChange={(e) => handleInputChange('ifscCode', e.target.value)}
                />
                <InputField
                  label="MICR Code"
                  value={formData.micrCode}
                  onChange={(e) => handleInputChange('micrCode', e.target.value)}
                />
                <div className="border-t border-gray-200 md:col-span-3 my-2 pt-4">
                    <p className="text-sm font-bold text-gray-800 mb-3">Customer Identity</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <InputField
                          label="Customer Id"
                          value={formData.customerId}
                          onChange={(e) => handleInputChange('customerId', e.target.value)}
                        />
                        <InputField
                          label="Account No."
                          value={formData.accountNumber}
                          onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                        />
                        <InputField
                          label="Name"
                          value={formData.accountHolderName}
                          onChange={(e) => handleInputChange('accountHolderName', e.target.value)}
                        />
                    </div>
                </div>
              </div>
            </div>

            {/* Right Column Fields */}
            <div className="p-6 bg-white">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-700" />
                Right Side Details (Address & Scheme)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <div className="md:col-span-3">
                    <InputField
                    label="Customer Address"
                    value={formData.customerAddress}
                    onChange={(e) => handleInputChange('customerAddress', e.target.value)}
                    />
                </div>
                <InputField
                  label="Operational Inst (Mode of Op)"
                  value={formData.modeOfOperation}
                  onChange={(e) => handleInputChange('modeOfOperation', e.target.value)}
                />
                <InputField
                  label="Nominee"
                  value={formData.nomineeName}
                  onChange={(e) => handleInputChange('nomineeName', e.target.value)}
                />
                <InputField
                  label="A/C Open Dt."
                  value={formData.accountOpenDate}
                  onChange={(e) => handleInputChange('accountOpenDate', e.target.value)}
                />
                <InputField
                  label="Scheme Desc"
                  value={formData.schemeDescription}
                  onChange={(e) => handleInputChange('schemeDescription', e.target.value)}
                />
                <InputField
                  label="Scheme Code"
                  value={formData.schemeCode}
                  onChange={(e) => handleInputChange('schemeCode', e.target.value)}
                />
                <InputField
                  label="Spl. Charge Code"
                  value={formData.specialChargeCode}
                  onChange={(e) => handleInputChange('specialChargeCode', e.target.value)}
                />
                <InputField
                  label="Deposit Insurance Cover"
                  value={formData.depositInsuranceCover}
                  onChange={(e) => handleInputChange('depositInsuranceCover', e.target.value)}
                />
              </div>
            </div>

            {/* Footer Fields */}
             <div className="p-6 bg-white">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5 text-blue-700" />
                Footer Contact Info
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField
                  label="Toll Free No"
                  value={formData.tollFreeNumber}
                  onChange={(e) => handleInputChange('tollFreeNumber', e.target.value)}
                />
                <InputField
                  label="Grievance Redress Officer (Branch)"
                  value={formData.grievanceOfficerBranch}
                  onChange={(e) => handleInputChange('grievanceOfficerBranch', e.target.value)}
                />
                 <InputField
                  label="Grievance Redress Officer (ZO)"
                  value={formData.grievanceOfficerZO}
                  onChange={(e) => handleInputChange('grievanceOfficerZO', e.target.value)}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200">
               <div className="text-sm text-gray-600 font-medium italic">
                  * Generated PDF will be 22cm x 9.2cm
               </div>
               <Button type="button" onClick={handleGeneratePDF} className="w-full sm:w-auto text-lg py-3 shadow-blue-200 shadow-lg" icon={<Printer size={20}/>}>
                  Generate Passbook
               </Button>
            </div>
          </form>
        </div>

        {/* Live Preview - Scaled for Screen */}
        <div className="border-t-2 border-dashed border-gray-300 pt-8">
           <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Web Preview (Approximate)</h3>
           <div className="mx-auto overflow-auto p-4 bg-gray-200 rounded-lg">
               {/* Fixed width container simulating 22cm width */}
               <div 
                className="bg-white shadow-2xl mx-auto relative overflow-hidden border border-black rounded-lg"
                style={{
                    width: '220mm',
                    height: '92mm',
                    fontFamily: '"Courier New", Courier, monospace',
                    fontSize: '11px', // adjusted for screen readability
                    padding: '5mm',
                    color: '#000000',
                    border: '2px solid black',
                    borderRadius: '5px'
                }}
               >
                  {/* Texture */}
                  <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                  
                  {/* Top Right Header */}
                  <div className="absolute top-[5mm] right-[5mm] text-right text-[10px]">
                      Deposit Insurance Cover : {formData.depositInsuranceCover}<br/>
                      <span className="text-lg font-bold">Bank of India</span>
                  </div>

                  {/* Main Grid: Left and Right Columns */}
                  <div className="flex flex-row h-[60mm] mt-4">
                      
                      {/* Left Column */}
                      <div className="w-[100mm] pr-4 space-y-1">
                          <div className="flex"><span className="w-24 shrink-0 font-bold">Br. Name   :</span><span>{formData.branchName}</span></div>
                          <div className="flex"><span className="w-24 shrink-0 font-bold">Br. Address:</span><span className="break-words leading-tight">{formData.branchAddress}</span></div>
                          <div className="flex"><span className="w-24 shrink-0 font-bold">Br. Tel    :</span><span>{formData.branchPhone}</span></div>
                          <div className="flex"><span className="w-24 shrink-0 font-bold">Br. Email  :</span><span>{formData.branchEmail}</span></div>
                          <div className="flex"><span className="w-24 shrink-0 font-bold">IFSC Code  :</span><span>{formData.ifscCode}</span></div>
                          <div className="flex"><span className="w-24 shrink-0 font-bold">MICR Code  :</span><span>{formData.micrCode}</span></div>
                          
                          {/* Reduced top padding from 4 to 2 (approx 3mm pdf spacer) */}
                          <div className="pt-2 space-y-1">
                             <div className="flex"><span className="w-24 shrink-0 font-bold">Customer Id :</span><span>{formData.customerId}</span></div>
                             <div className="flex"><span className="w-24 shrink-0 font-bold">Account No. :</span><span>{formData.accountNumber}</span></div>
                             <div className="flex"><span className="w-24 shrink-0 font-bold">Name        :</span><span className="font-bold">{formData.accountHolderName}</span></div>
                          </div>
                      </div>

                      {/* Right Column */}
                      <div className="flex-1 space-y-1 pl-4">
                           <div className="flex"><span className="w-32 shrink-0 font-bold">Address          :</span><span className="uppercase leading-tight">{formData.customerAddress}</span></div>
                           <div className="flex"><span className="w-32 shrink-0 font-bold">Operational Inst :</span><span>{formData.modeOfOperation}</span></div>
                           <div className="flex"><span className="w-32 shrink-0 font-bold">Nominee          :</span><span>{formData.nomineeName}</span></div>
                           
                           {/* Reduced top padding from 8 to 4 */}
                           <div className="pt-4 space-y-1">
                                <div className="flex"><span className="w-32 shrink-0 font-bold">A/C Open Dt.     :</span><span>{formData.accountOpenDate}</span></div>
                                <div className="flex"><span className="w-32 shrink-0 font-bold">Scheme Desc      :</span><span>{formData.schemeDescription}</span></div>
                                <div className="flex"><span className="w-32 shrink-0 font-bold">Scheme Code      :</span><span>{formData.schemeCode}</span></div>
                                <div className="flex"><span className="w-32 shrink-0 font-bold">Spl. Charge Code :</span><span>{formData.specialChargeCode}</span></div>
                           </div>
                      </div>
                  </div>

                  {/* Footer */}
                  <div className="absolute bottom-[2mm] left-[5mm] right-[5mm] text-[10px] space-y-[2px] leading-tight pt-1">
                      <div>For your queries / enquiry</div>
                      <div>Toll free no. of our call center:{formData.tollFreeNumber}</div>
                      <div>Grievance Redress Officer, Branch: {formData.grievanceOfficerBranch}</div>
                      <div className="flex justify-between">
                          <span>This pass book is system generated and does not require any initials</span>
                          <span>Grievance Redress Officer, ZO: {formData.grievanceOfficerZO}</span>
                      </div>
                  </div>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
}
