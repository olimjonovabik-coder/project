import {
  Button,
  Input,
  Card,
  Typography,
  Alert,
} from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import instance from "../utils/axios";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export default function Update() {
  const { id } = useParams();
  const nav = useNavigate();
  const [showAlert, setShowAlert] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  async function handleGetEmployee(id) {
    const res = await instance.get(`/users/${id}`);
    return res.data;
  }

  const { isLoading, error, data } = useQuery({
    queryKey: ["getUser", id],
    queryFn: () => handleGetEmployee(id),
  });

  useEffect(() => {
    if (data) reset(data);
  }, [data, reset]);

  async function handlePutEmployee({ id, ...employee }) {
    return instance.put(`/users/${id}`, employee);
  }

  const updateMutation = useMutation({
    mutationFn: handlePutEmployee,
    onSuccess: () => {
      setShowAlert(true);
      setTimeout(() => nav("/"), 1500);
    },
  });

  const handleUpdate = (formData) => {
    updateMutation.mutate({ ...formData, id });
  };

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-red-400">
        Error loading data
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <Card className="w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-300 bg-white">

        <Typography
          variant="h4"
          className="text-center mb-6 font-bold text-black"
        >
          Update Employee
        </Typography>
        {showAlert && (
          <Alert className="mb-4 bg-yellow-400 text-black font-semibold border border-black">
            ✔ Employee updated successfully
          </Alert>
        )}

        <form
          onSubmit={handleSubmit(handleUpdate)}
          className="flex flex-col gap-5"
        >
          <Input
            {...register("image", { required: true })}
            label="Image URL"
            color="gray"
          />

          <Input
            {...register("name", { required: true })}
            label="Full Name"
            color="gray"
          />

          <Input
            {...register("email", { required: true })}
            label="Email"
            color="gray"
          />

          <Input
            {...register("role", { required: true })}
            label="Role"
            color="gray"
          />

          <Input
            {...register("salary", { required: true })}
            label="Salary"
            type="number"
            color="gray"
          />

          <Input
            {...register("department", { required: true })}
            label="Department"
            color="gray"
          />

          <Button
            type="submit"
            loading={updateMutation.isLoading}
            className="bg-black text-yellow-400 hover:bg-gray-900 transition-all shadow-md"
            fullWidth
          >
            Update Employee
          </Button>
        </form>
      </Card>
    </div>
  );
}
