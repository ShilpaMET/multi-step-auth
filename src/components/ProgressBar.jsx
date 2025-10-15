const ProgressBar = ({ step, totalSteps }) => {
  const progress = ((step - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="w-full mb-6">
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-center text-gray-600 mt-2">
        Step {step} of {totalSteps}
      </p>
    </div>
  );
};

export default ProgressBar;
