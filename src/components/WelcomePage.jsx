import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center  bg-white px-4 text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to the Ultimate TVET Math App!
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-md">
        Whether you're just getting started or gearing up for exams, choose your
        current level and unlock study tools designed to help you succeed in
        N-level Mathematics.
      </p>
      <div className="flex gap-4">
        <Link to="/n4">
          <button className="btn">N4</button>
        </Link>
        <Link to="/n5">
          <button className="btn">N5</button>
        </Link>

        <Link to="/n6">
          <button className="btn">N6</button>
        </Link>
      </div>
    </main>
  );
};

export default WelcomePage;
