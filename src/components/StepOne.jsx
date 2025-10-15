import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const StepOne = ({ nextStep, updateFormData }) => {
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Enter valid 10-digit phone number")
      .required("Phone number is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm your password"),
  });

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        updateFormData(values);
        nextStep();
      }}
    >
      {() => (
        <Form className="space-y-4">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Create Your Account
          </h2>

          {["name", "email", "phone", "password", "confirmPassword"].map(
            (field, i) => (
              <div key={i}>
                <Field
                  name={field}
                  type={
                    field.includes("password")
                      ? "password"
                      : field === "email"
                      ? "email"
                      : "text"
                  }
                  placeholder={
                    field === "confirmPassword"
                      ? "Confirm Password"
                      : field.charAt(0).toUpperCase() + field.slice(1)
                  }
                  className="w-full p-2 border rounded-md"
                />
                <ErrorMessage
                  name={field}
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            )
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Send OTP
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default StepOne;
