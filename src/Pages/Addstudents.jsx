import { Button, Input, Card, Typography } from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import instance from "../utils/axios";
import { useMutation } from "@tanstack/react-query";

export default function AddEmployee() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const nav = useNavigate();

  async function handlePostEmployee(employee) {
    const res = await instance.post("/users", employee);
    return res.data;
  }

  const employeeMutation = useMutation({
    mutationFn: handlePostEmployee,
    onSuccess: () => {
      nav("/");
    },
  });

  const handleCreate = (data) => {
    employeeMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-100 px-4">
      <Card className="w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white">
        <Typography
          variant="h4"
          className="text-center font-bold mb-6 text-indigo-600"
        >
          Add New Employee
        </Typography>

        <form onSubmit={handleSubmit(handleCreate)} className="flex flex-col gap-5">
          <div>
            <Input
              {...register("ImageURL", { required: "Image URL is required" })}
              label="Image URL"
              color="blue"
              error={!!errors.ImageURL}
            />
            {errors.ImageURL && (
              <p className="text-red-500 text-sm mt-1">
                {errors.ImageURL.message}
              </p>
            )}
          </div>

          {/* Full Name */}
          <div>
            <Input
              {...register("Fullname", { required: "Name is required" })}
              label="Full Name"
              color="purple"
              error={!!errors.Fullname}
            />
            {errors.Fullname && (
              <p className="text-red-500 text-sm mt-1">
                {errors.Fullname.message}
              </p>
            )}
          </div>

          {/* Role */}
          <div>
            <Input
              {...register("Role", { required: "Role is required" })}
              label="Role"
              color="green"
              error={!!errors.Role}
            />
            {errors.Role && (
              <p className="text-red-500 text-sm mt-1">
                {errors.Role.message}
              </p>
            )}
          </div>

          {/* Salary */}
          <div>
            <Input
              {...register("Salary", { required: "Salary is required" })}
              label="Salary"
              type="number"
              color="orange"
              error={!!errors.Salary}
            />
            {errors.Salary && (
              <p className="text-red-500 text-sm mt-1">
                {errors.Salary.message}
              </p>
            )}
          </div>

          {/* Department */}
          <div>
            <Input
              {...register("Department", { required: "Department is required" })}
              label="Department"
              color="teal"
              error={!!errors.Department}
            />
            {errors.Department && (
              <p className="text-red-500 text-sm mt-1">
                {errors.Department.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            loading={employeeMutation.isPending}
            className="bg-gradient-to-r from-indigo-600 to-purple-600"
            fullWidth
          >
            {employeeMutation.isPending ? "Creating..." : "Create Employee"}
          </Button>
        </form>
      </Card>
    </div>
  );
}