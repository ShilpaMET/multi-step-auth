import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const StepTwo = ({ nextStep, prevStep, updateFormData }) => {
  const validationSchema = Yup.object({
    otp: Yup.string()
      .length(6, "OTP must be 6 digits")
      .required("OTP is required"),
  });

  return (
    <Formik
      initialValues={{ otp: "" }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        updateFormData(values);
        nextStep();
      }}
    >
      {() => (
        <Form className="space-y-4">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Verify OTP
          </h2>

          <div>
            <Field
              name="otp"
              type="text"
              placeholder="Enter 6-digit OTP"
              className="w-full p-2 border rounded-md"
            />
            <ErrorMessage
              name="otp"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={prevStep}
              className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500"
            >
              Back
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Verify
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default StepTwo;
