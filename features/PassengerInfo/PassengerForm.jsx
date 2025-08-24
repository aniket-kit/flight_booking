import { useEffect, useState } from "react";
import TextField from "@/shared/ui/Input/TextField";

export const PassengerForm = ({ passengerNo, ageGroup, getValues }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    suffix: "",
    dob: "",
    email: "",
    phone: "",
    redress: "",
    knownTraveler: "",
  });

  // Notify parent on value change
  useEffect(() => {
    getValues(formData);
  }, [formData, getValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="passenger-form">
      <h4 className="text-gray-600 mb-4">
        Passenger {passengerNo} ({ageGroup})
      </h4>

      <div className="grid grid-cols-3 gap-5">
        <TextField
          placeholder="First Name"
          required
          id={"firstName" + passengerNo}
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Middle"
          id={"middleName" + passengerNo}
          name="middleName"
          value={formData.middleName}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Last Name"
          required
          id={"lastName" + passengerNo}
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Suffix"
          id={"suffix" + passengerNo}
          name="suffix"
          value={formData.suffix}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Date of Birth"
          required
          helperText="MM/DD/YY"
          id={"dob" + passengerNo}
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          autoComplete="on"
        />
      </div>

      <div className="grid grid-cols-2 gap-5 my-9">
        <TextField
          placeholder="Email address"
          required
          id={"email" + passengerNo}
          name="email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Phone number"
          required
          id={"phone" + passengerNo}
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Redress number"
          id={"redress" + passengerNo}
          name="redress"
          value={formData.redress}
          onChange={handleChange}
          autoComplete="on"
        />
        <TextField
          placeholder="Known traveler number"
          required
          id={"knownTraveler" + passengerNo}
          name="knownTraveler"
          value={formData.knownTraveler}
          onChange={handleChange}
          autoComplete="on"
        />
      </div>
    </form>
  );
};
