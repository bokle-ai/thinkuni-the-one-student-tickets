
const StaysTermsAndConditions = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-xl font-semibold text-center mb-4">STAYS CATEGORY</h1>
      
      <section className="mb-8">
        <h3 className="text-lg font-semibold mb-4">HOW IT WORKS:</h3>
        <ol className="list-decimal pl-6 space-y-2">
          <li>THINKUNI is a B2C Platform where products and services are held together as a one stop solution.</li>
          <li>The Platform is tailored for college students to offer student discounts on various products and services; however even the general audience who are not college students will also be able to access the "One Stop Solution" for more convenience and better user experience reaching a wider user base.</li>
          <li>As a part of the stays category, vendors can directly list their entities inside the platform, the vendors will be given their own admin dashboard from THINKUNI.</li>
          <li>
            The Stays category will be divided in four subcategories:
            <ol className="list-decimal pl-8 mt-2">
              <li>Pg's</li>
              <li>Hostel's</li>
              <li>Tour packages</li>
              <li>Turfs</li>
            </ol>
            The vendors will be able to set the actual price for their service, by default there is a standard concession of 10% offer for student profiles which will not be editable by the vendor.
          </li>
          <li>The student offer can be edited by the vendor, but not less than 10% - (only for student profiles). The student offer is applicable only towards Tour packages and Turf sub categories.</li>
          <li>In case of Turf's the vendors will be able to upload the available slots for the day to book their entity.</li>
          <li>In case of Tour packages, the vendors will be able to list their package and the users will be able to submit an enquiry form to the vendor, and the vendor shall take over for further information.</li>
          <li>
            On the view of student offers:
            <ol className="list-alpha pl-8 mt-2">
              <li>The students booking the turf are entitled to avail 10% offer on their booking; booking with offer price is applicable only with prepaid services.</li>
              <li>If the student profile is booking a group tour package, the student offer is only valid for all those who have valid student ID among the group and the others have to pay up the said price.</li>
              <li>In terms of solo trip or joining a planned trip as a plus one, if the user is a student 10% deduction is applicable else the user pays the actual amount.</li>
            </ol>
          </li>
          <li>On the view of Pgs and Hostels the vendor can upload their listing with proper details and amenities, if the user is interested they will submit an enquiry form towards the listing and the vendor shall take over from their side after that. No deductions are applicable on the said price for those listings.</li>
          <li>There is a Hook strategy implemented inside the platform where vendors will be able to issue additional coupons for their products or services, which can be used in their native stores or websites to hook them to their brands and products.</li>
          <li>So the vendor can additionally upload coupon codes of their own in the admin dashboard, when a user places a purchase inside our platform the CRM algorithm selects a suitable user and issues a coupon upon every purchase made by the user to make them hooked to our platform promoting more sales.</li>
          <li>Refund and return policy can be set by vendors with their own terms and conditions. The user will post refund or return queries to the platform initially, THINKUNI will investigate upon the situation and if the situation is compliant with the vendor's refund and return policy, the vendor shall proceed to resolve the issue.</li>
        </ol>
      </section>
      
      <section className="mb-8">
        <h3 className="text-lg font-semibold mb-4">TERMS AND CONDITIONS</h3>
        <ol className="list-decimal pl-6 space-y-4">
          <li>
            <p className="font-semibold">Free Trial Period</p>
            <p>Vendors will receive a 5-month free trial period to assess the platform's benefits before committing to a paid plan. After the trial period the vendor agrees to sign a new Memorandum and Terms sheet upon renewal.</p>
          </li>
          <li>
            <p className="font-semibold">Package Selection</p>
            <p>Vendors may choose one of the following packages after the trial:</p>
            <ul className="list-disc pl-8 mt-2">
              <li>Basic Package: ₹2,500/month</li>
              <li>Advanced Package: ₹5,000/month</li>
            </ul>
            <p className="mt-2">(Note: The Advanced package is limited to a maximum of 10 vendors per category on a first-come, first-served basis.)</p>
            <p className="mt-2">The Advanced Package includes, sponsored banners, carousels, social media promotions - once per month and crm inside the platform.</p>
            <p className="mt-2">The Basic Package vendors may also avail the perks of advanced package with an additional payment of Rs. 3000/- whenever needed.</p>
            <p className="mt-2">The Packages listed here are inclusive of gst.</p>
          </li>
          <li>
            <p className="font-semibold">Minimum Discount Requirement</p>
            <p>Vendors must provide a minimum discount of 10% on all products/services listed on the platform at all times "only for student profiles".</p>
          </li>
          <li>
            <p className="font-semibold">Verification</p>
            <p>All uploaded listings are subject to verification and will only go live after approval by the admin.</p>
          </li>
          <li>
            <p className="font-semibold">Earnings Withdrawal</p>
            <p>Vendors can withdraw their earnings through payouts applicable twice per month. The vendor's payout will be sent only to a current account. The vendor will pay the platform fee during the last week of every month after completion of the trial period. If failed, the second payout of the month will be withheld until the platform fee is paid. A standard 2% processing charges shall be deducted upon the payout amount during withdrawal. The earnings withdrawal clause is only applicable for Turf sub-category other subcategories may transact payment directly from the user upon successful enquiry.</p>
          </li>
          <li>
            <p className="font-semibold">Payment Compliance</p>
            <p>If a vendor fails to pay their monthly dues, the platform holds rights to withhold their payouts / or reduce the applicable amount from the payouts.</p>
          </li>
          <li>
            <p className="font-semibold">Product/Vendor Compliance</p>
            <p>The vendor vouches to entertain ethical practices and follow legal compliances imposed upon by the Indian government. If failed or found to be guilty it will lead to immediate termination of the partnership with no claim towards unreleased payouts and legal actions upon the vendor.</p>
          </li>
          <li>
            <p className="font-semibold">Future Prospects</p>
            <p>The vendor agrees to adhere to any changes in the terms and conditions on an annual basis, in accordance with future updates.</p>
          </li>
          <li>
            <p className="font-semibold">Future Updates</p>
            <p>The vendor acknowledges and agrees to comply with any updates, changes, or modifications to the platform's features, functionality, or operations, which may be implemented by THINKUNI. These updates will be introduced periodically, approximately every 6 months, as part of the platform's ongoing development and enhancement efforts.</p>
          </li>
          <li>
            <p className="font-semibold">KYC</p>
            <p>KYC Documentation: The vendor shall provide valid and accurate documentation as part of the KYC process. This may include, but is not limited to, identification proof (e.g., Aadhaar, Passport, or Driving License), business registration documents (e.g., GST registration, business licenses), and financial documents (e.g., bank account details, tax filings).</p>
            <p className="mt-2">Non-Compliance: Failure to provide the required documentation or accurate information will result in the suspension of the vendor's account and removal from the platform until the required KYC documents are submitted and verified.</p>
            <p className="mt-2">Falsification or Forgery: The vendor agrees not to provide false, fraudulent, or forged documents as part of the KYC process. If the platform determines that the vendor has submitted any forged or falsified documents, the vendor will be subject to the following actions:</p>
            <ul className="list-disc pl-8 mt-2">
              <li>Immediate Termination: The vendor's account may be terminated immediately, and any current or pending transactions may be canceled.</li>
              <li>Legal Action: The platform reserves the right to pursue legal action if necessary, including reporting to relevant authorities for further investigation and prosecution.</li>
            </ul>
            <p className="mt-2">Refund and Suspension: Any products or services provided by the vendor that were purchased by users under fraudulent circumstances may not be refunded or returned, and the vendor will bear full responsibility for any associated customer complaints or disputes.</p>
          </li>
          <li>
            <p className="font-semibold">Termination</p>
            <p>The vendor may exit from the platform whenever they choose, subject to the terms and conditions outlined in this agreement. Upon termination, the vendor agrees to:</p>
            <ul className="list-disc pl-8 mt-2">
              <li>Remove Listings: All product listings, offers, and coupons associated with the vendor will be promptly removed from the platform.</li>
              <li>Outstanding Payments: Any pending payments or financial obligations between the vendor and the platform will be settled according to the agreed terms. The vendor agrees to pay any outstanding fees or commissions owed.</li>
              <li>Return of Platform Assets: Any proprietary content, data, or other materials provided by the platform, which are not owned by the vendor, must be returned or deleted as per the platform's instructions.</li>
              <li>Data Retention: The platform may retain certain information, such as transaction history or other necessary records, in accordance with applicable laws and the platform's policy.</li>
              <li>Ongoing Responsibilities: The vendor's termination date will be set by THINKUNI. The vendor remains responsible for any obligations or legal liabilities that arise before the termination date. This includes fulfilling any ongoing customer service requests, warranty obligations, or returns.</li>
            </ul>
          </li>
        </ol>
      </section>
    </div>
  );
};

export default StaysTermsAndConditions;