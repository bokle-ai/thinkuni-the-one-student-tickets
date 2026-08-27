import { BsPatchCheckFill } from "react-icons/bs";
import ChangePassword from "./changePassword";

function ProfileGeneral() {
  const student = localStorage.getItem("isVerified");

  return (
    <>
    <div className="flex flex-col md:flex-row gap-4 rounded-lg shadow-lg w-full ">
      {/* Form Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-3/5 p-6">
        <div className="flex flex-col justify-start gap-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="firstName">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="First Name"
            className="form-control border border-gray-300 p-2 rounded-md"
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
            className="form-control border border-gray-300 p-2 rounded-md"
          />
        </div>
        <div className="flex flex-col justify-start gap-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="username">
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Username"
            className="form-control border border-gray-300 p-2 rounded-md"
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
            className="form-control border border-gray-300 p-2 rounded-md"
          />
        </div>
        <div className="flex flex-col justify-start gap-2 sm:col-span-2">
          <label className="text-sm text-[#4f5d77]" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email"
            className="form-control border border-gray-300 p-2 rounded-md"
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
            className="form-control border border-gray-300 p-2 rounded-md"
          />
        </div>
        {
          student && (
            <div className="flex flex-row justify-center gap-2 mt-6">
              <div className="flex items-center gap-2 p-3">
                <BsPatchCheckFill className="text-green-500 text-xl" />
                <span className="text-green-600 font-semibold text-center">Student Account</span>
              </div>
            </div>
          )
        }

        <button
          className="btn bg-[#FE7A00] text-white mt-4 p-3 rounded sm:col-span-2 w-full sm:w-2/5"
          type="submit"
        >
          Save Changes
        </button>
      </div>

      {/* Profile Picture Section */}
      <div className="hidden md:flex md:flex-col md:items-center md:justify-start md:w-2/5 md:px-6 md:mb-4">
        <img
          src="https://placehold.co/200x200"
          alt="profile"
          className="rounded-full mt-4 w-32 h-32 md:w-40 md:h-40 object-cover"
        />
        <button className="btn bg-[#FE7A00] text-white mt-4 p-2 rounded">
          Upload
        </button>
      </div>
    </div>

    {/* change password */}
    <ChangePassword />

    </>

  );
}

export default ProfileGeneral;






