const StepThree = ({ formData }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-4">
      <h2 className="text-2xl font-bold text-green-600">
        Registration Successful
      </h2>
      <p className="text-gray-600">
        Thank you, <span className="font-semibold">{formData.name}</span>! <br />
        Your account has been created successfully.
      </p>

      <div className="bg-gray-100 p-4 rounded-lg w-full">
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>
      </div>
    </div>
  );
};

export default StepThree;
