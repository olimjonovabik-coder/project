import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
  Tooltip,
} from "@material-tailwind/react";
import instance from "../utils/axios";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";

const Product = () => {
  const queryClient = useQueryClient();

  const fetchEmployees = async () => {
    const res = await instance.get("/users");
    return res.data;
  };

  const { isLoading, error, data } = useQuery({
    queryKey: ["employees"],
    queryFn: fetchEmployees,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => instance.delete(`/users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  const statuses = useMemo(
    () => [
      "Currently pretending to work 🧐",
      "Powered by coffee ☕",
      "Out of office… mentally 😴",
      "Coding like a ninja 🥷",
      "Waiting for Friday… ⏳",
      "Secretly a superhero 🦸‍♂️",
      "Debugging the universe 🌌",
      "Dreaming of vacation 🌴",
    ],
    []
  );

  const getRandomStatus = () =>
    statuses[Math.floor(Math.random() * statuses.length)];

  const stableData = useMemo(() => {
    if (!data) return [];
    return data.map((emp) => ({
      ...emp,
      status: getRandomStatus(),
      avatar: emp.image || `https://i.pravatar.cc/300?u=${emp.id}`,
    }));
  }, [data, statuses]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-green-900 text-green-400 text-xl animate-pulse">
        Loading… Employees are booting up 🖥️
      </div>
    );
  }

  if (error instanceof Error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-green-900 text-red-500 text-xl">
        Oops! {error.message} 😱
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-900 to-black px-6 py-10">
      <h1 className="text-4xl font-extrabold text-center text-green-400 mb-10 animate-pulse">
        🟢 Employee Dashboard 🟢
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stableData.map((employee) => (
          <Card
            key={employee.id}
            className="bg-black/80 backdrop-blur-lg border border-green-500/30 rounded-2xl shadow-xl
              hover:scale-[1.05] hover:shadow-green-500/40 hover:shadow-2xl transition-all duration-500 relative group"
          >
            <CardHeader shadow={false} floated={false} className="h-56 relative">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-full h-full object-cover rounded-t-2xl transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-t-2xl"></div>

              <span className="absolute bottom-3 left-3 bg-green-600 text-black text-xs px-3 py-1 rounded-full animate-pulse font-semibold">
                {employee.role || "Employee"}
              </span>
            </CardHeader>

            <CardBody className="text-green-300 space-y-3">
              <Typography className="font-bold text-lg text-green-400">
                {employee.name || employee.Fullname}
              </Typography>

              <div className="text-sm text-green-200">📧 {employee.email}</div>

              <div className="text-sm">
                💼{" "}
                <span className="bg-green-600 text-black px-2 py-1 rounded-lg font-semibold">
                  {employee.department || "IT"}
                </span>
              </div>

              <div className="text-sm">
                💰{" "}
                <span className="bg-black border border-green-500 text-green-400 px-2 py-1 rounded-lg font-bold">
                  ${employee.salary || "1200"}
                </span>
              </div>

              <div className="text-xs italic text-green-400 bg-green-900/30 px-2 py-1 rounded-md font-semibold">
                {employee.status}
              </div>

              <div className="grid grid-cols-3 gap-2 mt-5">
                <Link to={`/update/${employee.id}`}>
                  <Tooltip content="Edit employee details">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-black transition duration-300 hover:scale-105"
                      fullWidth
                    >
                      Edit
                    </Button>
                  </Tooltip>
                </Link>

                <Link to={`/more/${employee.id}`}>
                  <Tooltip content="View more info">
                    <Button
                      size="sm"
                      className="bg-green-800 hover:bg-green-700 text-white transition duration-300 hover:scale-105"
                      fullWidth
                    >
                      More
                    </Button>
                  </Tooltip>
                </Link>

                <Tooltip content="Delete employee">
                  <Button
                    size="sm"
                    disabled={deleteMutation.isPending}
                    className="bg-black border border-red-500 text-red-500 hover:bg-red-600 hover:text-white transition duration-300 hover:scale-105"
                    fullWidth
                    onClick={() => deleteMutation.mutate(employee.id)}
                  >
                    {deleteMutation.isPending ? "Deleting..." : "Delete"}
                  </Button>
                </Tooltip>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Product;