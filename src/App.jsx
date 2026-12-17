import { useState, useCallback } from "react";
import hero from "./assets/hero.png";

/* ------------------------------------------------------------------ */
/*  Paletas. Las clases van escritas completas (Tailwind v4 no detecta  */
/*  clases construidas con plantillas tipo `bg-${color}-500`).          */
/* ------------------------------------------------------------------ */
const palettes = {
  brand: {
    label: "Brand",
    solid: "bg-brand-600 text-white hover:bg-brand-700 outline-brand-600",
    outline: "border border-brand-600 text-brand-700 hover:bg-brand-50 outline-brand-600",
    soft: "bg-brand-100 text-brand-800 hover:bg-brand-200 outline-brand-600",
    ghost: "text-brand-700 hover:bg-brand-50 outline-brand-600",
    badge: "bg-brand-100 text-brand-800",
    badgeSolid: "bg-brand-600 text-white",
    badgeOutline: "border border-brand-300 text-brand-700",
    dot: "bg-brand-500",
  },
  primary: {
    label: "Primary",
    solid: "bg-primary-500 text-text-950 hover:bg-primary-400 outline-primary-600",
    outline: "border border-primary-600 text-primary-800 hover:bg-primary-50 outline-primary-600",
    soft: "bg-primary-100 text-primary-900 hover:bg-primary-200 outline-primary-600",
    ghost: "text-primary-800 hover:bg-primary-50 outline-primary-600",
    badge: "bg-primary-100 text-primary-900",
    badgeSolid: "bg-primary-500 text-text-950",
    badgeOutline: "border border-primary-400 text-primary-800",
    dot: "bg-primary-500",
  },
  secondary: {
    label: "Secondary",
    solid: "bg-secondary-600 text-white hover:bg-secondary-700 outline-secondary-600",
    outline: "border border-secondary-600 text-secondary-700 hover:bg-secondary-50 outline-secondary-600",
    soft: "bg-secondary-100 text-secondary-800 hover:bg-secondary-200 outline-secondary-600",
    ghost: "text-secondary-700 hover:bg-secondary-50 outline-secondary-600",
    badge: "bg-secondary-100 text-secondary-800",
    badgeSolid: "bg-secondary-600 text-white",
    badgeOutline: "border border-secondary-300 text-secondary-700",
    dot: "bg-secondary-500",
  },
  background: {
    label: "Background",
    solid: "bg-background-700 text-white hover:bg-background-800 outline-background-700",
    outline: "border border-background-700 text-background-800 hover:bg-background-50 outline-background-700",
    soft: "bg-background-100 text-background-900 hover:bg-background-200 outline-background-700",
    ghost: "text-background-800 hover:bg-background-50 outline-background-700",
    badge: "bg-background-100 text-background-900",
    badgeSolid: "bg-background-700 text-white",
    badgeOutline: "border border-background-400 text-background-800",
    dot: "bg-background-500",
  },
};

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const textShades = [600, 700, 800, 900, 950];

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

/* ------------------------------------------------------------------ */
/*  Piezas pequeñas                                                     */
/* ------------------------------------------------------------------ */
function Button({ palette = "brand", variant = "solid", size = "md", className = "", ...props }) {
  const p = palettes[palette];
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${sizes[size]} ${p[variant]} ${className}`}
      {...props}
    />
  );
}

function Badge({ palette = "brand", variant = "badge", dot = false, children }) {
  const p = palettes[palette];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${p[variant]}`}>
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${p.dot}`} aria-hidden="true" />}
      {children}
    </span>
  );
}

function Section({ title, description, children }) {
  return (
    <section className="space-y-5 border-t border-brand-200 pt-10">
      <header className="max-w-prose">
        <h2 className="text-2xl font-semibold text-text-900">{title}</h2>
        {description && <p className="mt-1 text-text-600">{description}</p>}
      </header>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Alertas                                                             */
/* ------------------------------------------------------------------ */
const alertStyles = {
  success: {
    box: "border-emerald-300 bg-emerald-50 text-emerald-900",
    close: "hover:bg-emerald-100",
    title: "Cambios guardados",
    text: "Tu perfil se ha actualizado correctamente.",
  },
  info: {
    box: "border-sky-300 bg-sky-50 text-sky-900",
    close: "hover:bg-sky-100",
    title: "Nueva versión disponible",
    text: "Recarga la página para usar la última versión.",
  },
  warning: {
    box: "border-amber-300 bg-amber-50 text-amber-900",
    close: "hover:bg-amber-100",
    title: "Tu sesión caduca en 5 minutos",
    text: "Guarda tu trabajo para no perder los cambios.",
  },
  error: {
    box: "border-red-300 bg-red-50 text-red-900",
    close: "hover:bg-red-100",
    title: "No se pudo enviar el formulario",
    text: "Revisa el campo de correo electrónico e inténtalo de nuevo.",
  },
};

function Alert({ type, onClose }) {
  const s = alertStyles[type];
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-lg border p-4 ${s.box}`}
    >
      <div className="flex-1">
        <p className="font-semibold">{s.title}</p>
        <p className="text-sm">{s.text}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar alerta"
        className={`rounded p-1 leading-none ${s.close}`}
      >
        ✕
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Notificaciones (toasts)                                             */
/* ------------------------------------------------------------------ */
const toastBar = {
  brand: "bg-brand-600",
  primary: "bg-primary-500",
  secondary: "bg-secondary-600",
  background: "bg-background-700",
};

function useToasts() {
  const [toasts, setToasts] = useState([]);
  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const push = useCallback(
    (toast) => {
      const id = crypto.randomUUID();
      setToasts((t) => [...t, { id, ...toast }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );
  return { toasts, push, dismiss };
}


function ToastStack({ toasts, dismiss }) {
  return (
    <div
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-3"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="flex overflow-hidden rounded-lg border border-brand-200 bg-white shadow-lg"
        >
          <span className={`w-1.5 shrink-0 ${toastBar[t.palette]}`} aria-hidden="true" />
          <div className="flex-1 p-3">
            <p className="text-sm font-semibold text-text-900">{t.title}</p>
            <p className="text-sm text-text-600">{t.text}</p>
          </div>
          <button
            type="button"
            onClick={() => dismiss(t.id)}
            aria-label="Cerrar notificación"
            className="self-start p-2 text-text-600 hover:text-text-900"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Acordeón                                                            */
/* ------------------------------------------------------------------ */
function Accordion({ items, palette = "brand", multiple = false }) {
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="divide-y divide-brand-200 overflow-hidden rounded-xl border border-brand-200 bg-white">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`acc-${palette}-${i}`}
                onClick={() => toggle(i)}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-text-900 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 ${palettes[palette].ghost}`}
              >
                {item.title}
                <span
                  aria-hidden="true"
                  className={`text-xl leading-none transition-transform motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`acc-${palette}-${i}`}
              role="region"
              className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-4 text-text-700">{item.body}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const faq = [
  {
    title: "¿Cómo cambio mi contraseña?",
    body: "Entra en Ajustes, abre la pestaña Seguridad y pulsa Cambiar contraseña. Te enviaremos un correo para confirmarlo.",
  },
  {
    title: "¿Puedo cancelar mi suscripción en cualquier momento?",
    body: "Sí. La cancelación se aplica al final del periodo ya pagado y no se cobra ninguna penalización.",
  },
  {
    title: "¿Dónde veo mis facturas?",
    body: "En Perfil > Facturación encontrarás todas las facturas disponibles para descargar en PDF.",
  },
];

/* ------------------------------------------------------------------ */
/*  Catálogo                                                            */
/* ------------------------------------------------------------------ */
export default function Catalog() {
  const [alerts, setAlerts] = useState(Object.keys(alertStyles));
  const { toasts, push, dismiss } = useToasts();

  return (
    <main className="min-h-screen bg-brand-50 px-4 py-12 text-text-800 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-12">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-prose">
            <h1 className="text-4xl font-bold text-text-950">Catálogo de componentes</h1>
            <p className="mt-2 text-lg text-text-600">
              Colores del tema, botones, insignias, alertas, notificaciones, acordeón y layout.
            </p>
          </div>
          <img src={hero} alt="Ilustración de capas apiladas" className="h-40 w-auto" />
        </header>

        {/* ---------------- Colores ---------------- */}
        <Section title="Colores" description="Escalas definidas en @theme de index.css.">
          <div className="space-y-6">
            {Object.entries(palettes).map(([key, p]) => (
              <div key={key}>
                <h3 className="mb-2 text-sm font-semibold text-text-800">{p.label}</h3>
                <div className="grid grid-cols-6 gap-2 sm:grid-cols-11">
                  {shades.map((s) => (
                    <div key={s} className="text-center">
                      <div
                        className="h-14 rounded-md border border-black/10"
                        style={{ backgroundColor: `var(--color-${key}-${s})` }}
                      />
                      <span className="text-xs text-text-600">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <h3 className="mb-2 text-sm font-semibold text-text-800">Texto</h3>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-11">
                {textShades.map((s) => (
                  <div key={s} className="text-center">
                    <div
                      className="h-14 rounded-md border border-black/10"
                      style={{ backgroundColor: `var(--color-text-${s})` }}
                    />
                    <span className="text-xs text-text-600">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ---------------- Botones ---------------- */}
        <Section title="Botones" description="Cuatro variantes por color, tres tamaños y estado desactivado.">
          <div className="space-y-6">
            {Object.entries(palettes).map(([key, p]) => (
              <div key={key} className="flex flex-wrap items-center gap-3">
                <span className="w-24 text-sm font-semibold text-text-800">{p.label}</span>
                <Button palette={key} variant="solid">Guardar</Button>
                <Button palette={key} variant="outline">Cancelar</Button>
                <Button palette={key} variant="soft">Ver más</Button>
                <Button palette={key} variant="ghost">Omitir</Button>
                <Button palette={key} variant="solid" disabled>Desactivado</Button>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-24 text-sm font-semibold text-text-800">Tamaños</span>
              <Button size="sm">Pequeño</Button>
              <Button size="md">Mediano</Button>
              <Button size="lg">Grande</Button>
            </div>
          </div>
        </Section>

        {/* ---------------- Badges ---------------- */}
        <Section title="Badges" description="Para estados, etiquetas y contadores.">
          <div className="space-y-4">
            {Object.entries(palettes).map(([key, p]) => (
              <div key={key} className="flex flex-wrap items-center gap-3">
                <span className="w-24 text-sm font-semibold text-text-800">{p.label}</span>
                <Badge palette={key}>Suave</Badge>
                <Badge palette={key} variant="badgeSolid">Sólido</Badge>
                <Badge palette={key} variant="badgeOutline">Contorno</Badge>
                <Badge palette={key} dot>Con punto</Badge>
              </div>
            ))}
          </div>
        </Section>

        {/* ---------------- Descripciones ---------------- */}
        <Section title="Descripciones" description="Texto de apoyo y listas de datos.">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-brand-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-text-900">Plan Profesional</h3>
              <p className="mt-1 text-text-700">
                Proyectos ilimitados, soporte por correo y exportación de informes en PDF.
              </p>
              <p className="mt-3 text-sm text-text-600">Se renueva cada mes. Cancela cuando quieras.</p>
              <div className="mt-4 flex gap-2">
                <Badge palette="secondary" dot>Activo</Badge>
                <Badge palette="primary" variant="badgeOutline">Mensual</Badge>
              </div>
            </article>

            <dl className="divide-y divide-brand-100 rounded-xl border border-brand-200 bg-white px-6">
              {[
                ["Nombre", "Augusto Pérez"],
                ["Correo", "augusto@ejemplo.com"],
                ["Rol", "Administrador"],
                ["Último acceso", "10 dic 2026, 20:44"],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-3">
                  <dt className="text-sm text-text-600">{term}</dt>
                  <dd className="text-sm font-medium text-text-900">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* ---------------- Alertas ---------------- */}
        <Section title="Alertas" description="Mensajes fijos dentro de la página. Se pueden cerrar.">
          <div className="space-y-3">
            {alerts.map((type) => (
              <Alert key={type} type={type} onClose={() => setAlerts((a) => a.filter((x) => x !== type))} />
            ))}
            {alerts.length < Object.keys(alertStyles).length && (
              <Button variant="soft" size="sm" onClick={() => setAlerts(Object.keys(alertStyles))}>
                Restaurar alertas
              </Button>
            )}
          </div>
        </Section>

        {/* ---------------- Notificaciones ---------------- */}
        <Section
          title="Notificaciones"
          description="Aparecen abajo a la derecha y desaparecen solas a los 4,5 segundos."
        >
          <div className="flex flex-wrap gap-3">
            {Object.entries(palettes).map(([key, p]) => (
              <Button
                key={key}
                palette={key}
                onClick={() =>
                  push({
                    palette: key,
                    title: `Notificación ${p.label}`,
                    text: "Se ha guardado el borrador de tu mensaje.",
                  })
                }
              >
                Lanzar {p.label}
              </Button>
            ))}
          </div>
        </Section>

        {/* ---------------- Acordeón ---------------- */}
        <Section title="Acordeón" description="Uno abierto a la vez (arriba) o varios a la vez (abajo).">
          <div className="grid gap-6 md:grid-cols-2">
            <Accordion items={faq} palette="brand" />
            <Accordion items={faq} palette="secondary" multiple />
          </div>
        </Section>

        {/* ---------------- Layout ---------------- */}
        <Section
          title="Layout"
          description="Estructura de página: barra superior, menú lateral, contenido en rejilla y pie."
        >
          <div className="overflow-hidden rounded-xl border border-brand-200 bg-white">
            {/* Barra superior */}
            <nav className="flex items-center justify-between gap-4 bg-brand-700 px-5 py-3 text-white">
              <span className="font-bold">Mi App</span>
              <ul className="hidden gap-5 text-sm sm:flex">
                <li><a href="#" className="hover:text-primary-300">Inicio</a></li>
                <li><a href="#" className="hover:text-primary-300">Proyectos</a></li>
                <li><a href="#" className="hover:text-primary-300">Contacto</a></li>
              </ul>
              <Button palette="primary" size="sm">Entrar</Button>
            </nav>

            <div className="grid md:grid-cols-[14rem_1fr]">
              {/* Menú lateral */}
              <aside className="border-b border-brand-200 bg-brand-50 p-4 md:border-r md:border-b-0">
                <p className="mb-2 text-xs font-semibold tracking-wide text-text-600 uppercase">Menú</p>
                <ul className="space-y-1 text-sm">
                  {["Panel", "Usuarios", "Informes", "Ajustes"].map((item, i) => (
                    <li key={item}>
                      <a
                        href="#"
                        className={`block rounded-md px-3 py-2 ${
                          i === 0
                            ? "bg-brand-600 text-white"
                            : "text-text-800 hover:bg-brand-100"
                        }`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

              {/* Contenido en rejilla */}
              <div className="space-y-4 p-5">
                <h3 className="text-lg font-semibold text-text-900">Panel</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Object.entries(palettes).slice(0, 3).map(([key, p]) => (
                    <article key={key} className="rounded-lg border border-brand-200 p-4">
                      <Badge palette={key} dot>{p.label}</Badge>
                      <p className="mt-2 text-2xl font-bold text-text-900">1.248</p>
                      <p className="text-sm text-text-600">Visitas este mes</p>
                    </article>
                  ))}
                </div>
                <div className="rounded-lg bg-background-50 p-4 text-sm text-background-900">
                  Zona de contenido principal.
                </div>
              </div>
            </div>

            {/* Pie */}
            <footer className="flex flex-wrap items-center justify-between gap-2 bg-text-900 px-5 py-3 text-sm text-white">
              <span>© 2026 Mi App</span>
              <span className="text-brand-200">Hecho con React + Tailwind</span>
            </footer>
          </div>
        </Section>
      </div>

      <ToastStack toasts={toasts} dismiss={dismiss} />
    </main>
  );
}


import MiBoton from './components'