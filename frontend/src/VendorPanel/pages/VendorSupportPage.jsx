import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
import ImageUpload from "../components/ImageUpload";

function VendorSupportPage() {
  return (
    <div className="flex">
      <SideBar />
      <div className="bg-gray-100 w-full min-h-screen">
        <Header />
        <Container>
          <div className="flex justify-start items-center">
            <h2 className="text-2xl font-semibold mb-4">Vendor Support</h2>
          </div>
          <div className="p-4 rounded bg-white shadow-lg border border-gray-200 mt-12 flex gap-6">
            <div
              id="support-form"
              className="w-full py-8 px-16 flex flex-col gap-6"
            >
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  placeholder="Email"
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  id="phone"
                  placeholder="Phone Number"
                  className="form-control"
                />
              </div>
              <div className="form-group">
                <label className="form-label w-1/4">Query Type :</label>
                <select id="queryType" className="form-select">
                  <option value="">Select Query Type</option>
                  <option value="info">Info</option>
                  <option value="grievance">Grievance</option>
                  <option value="support">Support</option>
                  <option value="review">Review</option>
                </select>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  id="subject"
                  placeholder="Subject"
                  className="form-control"
                />
              </div>
              <div className="w-full flex flex-col gap-4 form-group">
                <textarea
                  name="description"
                  id="description"
                  placeholder="Description"
                  className="form-control"
                  rows={5}
                ></textarea>
              </div>
              <div className="flex flex-col gap-4">
                <p>Attachements If Any</p>
                <ImageUpload type="all" multiple={true} />
              </div>
              <div className="flex justify-center">
                <button className="primary-button">Submit</button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default VendorSupportPage;
