import { Link, useParams } from "react-router-dom";
import instance from "../utils/axios";
import { useQuery } from "@tanstack/react-query";
import {
  Button,
  Card,
  CardBody,
  Typography,
} from "@material-tailwind/react";

export default function Info() {
  const { id } = useParams();

  async function handleGetEmployee(id) {
    const res = await instance.get(`/users/${id}`);
    return res.data;
  }

  const { isLoading, error, data } = useQuery({
    queryKey: ["getEmployee", id],
    queryFn: () => handleGetEmployee(id),
  });

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white text-xl">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-red-400 text-xl">
        {error.message}
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 px-4">

      {/* Blur circles */}
      <div className="absolute w-80 h-80 bg-purple-600 opacity-30 blur-3xl rounded-full top-0 left-0"></div>
      <div className="absolute w-80 h-80 bg-blue-600 opacity-30 blur-3xl rounded-full bottom-0 right-0"></div>

      <Card className="relative max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300">

        {/* IMAGE */}
        <div className="relative">
          <img
            src={data.image}
            alt={data.name}
            className="w-full h-72 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

          {/* Role badge */}
          <span className="absolute bottom-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm shadow-lg">
            {data.role || "Employee"}
          </span>
        </div>

        <CardBody className="text-white text-center">

          {/* Name */}
          <Typography variant="h4" className="mb-1 font-bold">
            {data.name}
          </Typography>

          {/* Email */}
          <Typography className="opacity-80 mb-4">
            {data.email}
          </Typography>

          {/* INFO BOXES */}
          <div className="grid grid-cols-2 gap-3 mb-6">

            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-sm opacity-70">Department</p>
              <p className="font-semibold">{data.department || "IT"}</p>
            </div>

            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-sm opacity-70">Salary</p>
              <p className="font-bold text-green-400">
                ${data.salary || "1200"}
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-3 col-span-2">
              <p className="text-sm opacity-70">Age</p>
              <p className="font-bold">{data.age}</p>
            </div>

          </div>

          {/* BUTTON */}
          <Link to="/">
            <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 transition-all shadow-lg">
              ⬅ Back to Dashboard
            </Button>
          </Link>

        </CardBody>
      </Card>
    </div>
  );
}
