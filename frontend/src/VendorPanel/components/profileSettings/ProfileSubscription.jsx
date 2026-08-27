function ProfileSubscription() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex gap-2 w-full items-center">
        <label className="text-sm text-[#4f5d77] w-1/4" htmlFor="accountType">
          Account Type :
        </label>
        <input
          type="text"
          id="accountType"
          name="accountType"
          placeholder="Account Type"
          className="form-control"
        />
      </div>
      <div className="flex gap-2 w-full items-center">
        <label className="text-sm text-[#4f5d77] w-1/4" htmlFor="validTo">
          Valid To :
        </label>
        <input
          type="date"
          id="validTo"
          name="validTo"
          placeholder="Valid To"
          className="form-control"
        />
      </div>
      <div className="flex gap-2 w-full items-center">
        <label className="text-sm text-[#4f5d77] w-1/4" htmlFor="nextPayment">
          Next Payment Date :
        </label>
        <input
          type="date"
          id="nextPayment"
          name="nextPayment"
          placeholder="Next Payment Date"
          className="form-control"
        />
      </div>
      <div className="flex gap-2 w-full items-center justify-center">
        <button className="btn bg-[#425A8B] text-white mt-4 p-3 rounded w-1/4">
          Cancel Subscription
        </button>
      </div>
    </div>
  );
}

export default ProfileSubscription;
