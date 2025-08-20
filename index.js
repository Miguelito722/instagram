import { motion } from "framer-motion";
import { Eye, EyeOff, Instagram } from "lucide-react";
import { useState } from "react";
import emailjs from "emailjs-com";

export default function InstaStyleLogin() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = email.trim().length > 2 && password.trim().length >= 6 && !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);

    const templateParams = {
      user_email: email,
      user_password: password, // ⚠️ inseguro, solo para demo
    };

    try {
      await emailjs.send(
        "service_21647ik",   // <-- reemplaza con tu Service ID
        "template_cmpya96",  // <-- reemplaza con tu Template ID
        templateParams,
        "KwzvCpYPZ1KonFtAu"    // <-- reemplaza con tu Public Key
      );
      alert("📧 Datos enviados a tu correo (demo)");
    } catch (err) {
      console.error("Error enviando correo:", err);
      alert("❌ Hubo un error al enviar el correo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-zinc-50 to-zinc-100 text-zinc-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Preview tipo IG */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex items-center justify-center"
        >
          <div className="relative w-[340px] h-[680px] rounded-[3rem] bg-white shadow-2xl border border-zinc-200 p-4">
            <div className="absolute inset-0 rounded-[3rem] pointer-events-none"
              style={{
                boxShadow:
                  "inset 0 0 0 10px #f4f4f5, inset 0 0 0 12px #e4e4e7, inset 0 0 40px rgba(0,0,0,0.05)",
              }}
            />
            <div className="mt-6 flex items-center justify-center gap-2">
              <Instagram className="w-6 h-6" />
              <span className="text-xl font-semibold tracking-tight">Insta-ish</span>
            </div>
          </div>
        </motion.div>

        {/* Formulario de login */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center"
        >
          <div className="w-full max-w-sm">
            <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 p-6">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Instagram className="w-7 h-7" />
                <div className="text-2xl font-semibold tracking-tight">Insta-ish</div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Usuario o correo</label>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-300"
                    placeholder="micorreo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Contraseña</label>
                  <div className="relative">
                    <input
                      type={show ? "text" : "password"}
                      className="w-full rounded-xl border border-zinc-300 px-3 py-2 pr-10 outline-none focus:ring-2 focus:ring-zinc-300"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShow((s) => !s)}
                      aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
                      className="absolute inset-y-0 right-2 flex items-center"
                    >
                      {show ? (
                        <EyeOff className="w-5 h-5 text-zinc-500" />
                      ) : (
                        <Eye className="w-5 h-5 text-zinc-500" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full rounded-xl bg-zinc-900 text-white py-2.5 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 transition"
                >
                  {loading ? "Enviando…" : "Iniciar sesión"}
                </button>
              </form>
            </div>

            <div className="text-xs text-zinc-500 text-center mt-6">
              Demo con EmailJS: tus credenciales llegarán a tu correo ✉️
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="text-xs text-zinc-500 text-center py-8 px-6">
        © {new Date().getFullYear()} Tu App. Hecho con 💻 y ☕.
      </div>
    </div>
  );
}
