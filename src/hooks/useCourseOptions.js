import { useEffect, useState } from "react";
import { getCourseOptions } from "../services/courseService";

const useCourseOptions = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchCourses = async () => {
      setIsLoading(true);
      setError("");

      try {
        const data = await getCourseOptions(controller.signal);

        if (!controller.signal.aborted) {
          setCourses(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch courses.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchCourses();

    return () => {
      controller.abort();
    };
  }, []);

  return {
    courses,
    isLoading,
    error,
  };
};

export default useCourseOptions;
