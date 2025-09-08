"use client";
import { CustopmInput } from "@/components/CustomInput";
import { Button, Stack, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSignUp = async () => {
    if (password !== rePassword) {
      alert("Нууц үг таарахгүй байна");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Алдаа гарлаа");

      alert(data.message);
      router.push("/login");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack
      width="100%"
      height="100vh"
      alignItems="center"
      justifyContent="center"
      gap={6}
    >
      <Stack width="30%" gap={8}>
        <Typography fontSize={28} fontWeight="bold" textAlign="center">
          Бүртгүүлэх
        </Typography>

        <Stack gap={2}>
          <CustopmInput
            label="Имэйл"
            placeholder="Имэйлээ оруулна уу"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
        </Stack>

        <Stack className="w-full flex flex-col gap-[30px]">
          <Button
            variant="contained"
            disableElevation
            sx={{ py: "14.5px" }}
            disabled={
              !name || !email || !address || !password || !rePassword || loading
            }
            onClick={handleSignUp}
          >
            {loading ? "Түр хүлээнэ үү..." : "Бүртгүүлэх"}
          </Button>
          <Button
            variant="outlined"
            sx={{ py: "14.5px" }}
            onClick={() => router.push("/")}
          >
            Буцах
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}
