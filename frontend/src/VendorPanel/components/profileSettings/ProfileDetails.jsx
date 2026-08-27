import ImageUpload from "../ImageUpload";

function ProfileDetails() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-4">
        <p>Aadhar Card File/ Image</p>
        <ImageUpload type="all" multiple={false} />
      </div>
      <div className="flex flex-col gap-4">
        <p>PAN Card File/ Image</p>
        <ImageUpload type="all" multiple={false} />
      </div>
      <div className="flex flex-col justify-start gap-2">
        <label className="text-sm text-[#4f5d77]" htmlFor="lastName">
          Bank Account Name
        </label>
        <input
          type="text"
          id="bankAccountName"
          name="bankAccountName"
          placeholder="Bank Account Name"
          className="form-control"
        />
      </div>
      <div className="flex flex-col justify-start gap-2">
        <label className="text-sm text-[#4f5d77]" htmlFor="bankAccountNumber">
          Bank Account Number
        </label>
        <input
          type="text"
          id="bankAccountNumber"
          name="bankAccountNumber"
          placeholder="Bank Account Number"
          className="form-control"
        />
      </div>
      <div className="flex flex-col justify-start gap-2">
        <label className="text-sm text-[#4f5d77]" htmlFor="ifscCode">
          IFSC Code
        </label>
        <input
          type="text"
          id="ifscCode"
          name="ifscCode"
          placeholder="IFSC Code"
          className="form-control"
        />
      </div>
    </div>
  );
}

export default ProfileDetails;
