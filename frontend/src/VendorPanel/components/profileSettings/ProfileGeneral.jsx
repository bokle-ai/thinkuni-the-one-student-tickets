function ProfileGeneral() {
  return (
    <div className="flex gap-6">
      <div className="grid grid-cols-2 gap-4 w-3/5 p-6">
        <div className="flex flex-col justify-start gap-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="firstName">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="First Name"
            className="form-control"
          />
        </div>
        <div className="flex flex-col justify-start gap-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="lastName">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="Last Name"
            className="form-control"
          />
        </div>
        <div className="flex flex-col justify-start gap-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="email">
            Email
          </label>
          <input
            type="text"
            id="email"
            name="email"
            placeholder="Email"
            className="form-control"
          />
        </div>
        <div className="flex flex-col justify-start gap-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="phone">
            Phone Number
          </label>
          <input
            type="text"
            id="phone"
            name="phone"
            placeholder="Phone Number"
            className="form-control"
          />
        </div>
        <div className="flex flex-col justify-start gap-2 col-span-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="address">
            Address
          </label>
          <input
            type="text"
            id="address"
            name="address"
            placeholder="Address"
            className="form-control"
          />
        </div>
        <div className="flex flex-col justify-start gap-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="dob">
            BirthDay
          </label>
          <input
            type="date"
            id="dob"
            name="dob"
            placeholder="BirthDay"
            className="form-control"
          />
        </div>

        <button
          className="btn bg-[#425A8B] text-white mt-4 p-3 rounded col-span-2 w-2/5"
          type="submit"
        >
          Save Changes
        </button>
      </div>
      <div className="flex flex-col items-center justify-start w-2/5">
        <img
          src="https://placehold.co/200x200"
          alt="profile"
          className="rounded-full mt-6"
        />
        <button className="btn bg-[#425A8B] text-white mt-4 p-3 rounded">
          Upload
        </button>
      </div>
    </div>
  );
}

export default ProfileGeneral;
