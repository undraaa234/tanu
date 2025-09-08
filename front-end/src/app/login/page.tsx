"use client";
import { CustopmInput } from "@/components/CustomInput";
import { Button, Stack, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Алдаа гарлаа");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Амжилттай нэвтэрлээ");
      router.push("/"); // Нүүр хуудас руу шилжүүлэх
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack height="100vh" alignItems="center" justifyContent="center" gap={6}>
      <Stack width="50%" gap={2}>
        <Typography fontSize={28} fontWeight="bold" textAlign="center">
          Нэвтрэх
        </Typography>

        <Stack gap={2}>
          <CustopmInput
            label="Имэйл"
            placeholder="Имэйл хаягаа оруулна уу"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
          <CustopmInput
            label="Нууц үг"
            placeholder="Нууц үг"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
        </Stack>

        <Stack pt={4} gap={4}>
          <Button
            variant="contained"
            disabled={!email || !password || loading}
            sx={{ py: "14.5px" }}
            onClick={handleLogin}
          >
            {loading ? "Түр хүлээнэ үү..." : "Нэвтрэх"}
          </Button>

          <Typography textAlign="center" color="text.secondary">
            Эсвэл
          </Typography>

          <Button
            variant="outlined"
            sx={{ py: "14.5px" }}
            onClick={() => router.push("/signup")}
          >
            Бүртгүүлэх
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
