import { motion } from "framer-motion";
import { FaBook, FaFutbol, FaUsers, FaCrown, FaTrophy, FaShieldAlt } from "react-icons/fa";

export default function Rules() {
    const sections = [
        {
            icon: <FaFutbol />,
            title: "Cómo participar",
            content: (
                <>
                    <p>1. Iniciá sesión con tu cuenta de Google.</p>
                    <p>2. Realizá tus predicciones antes del inicio de cada partido.</p>
                    <p>3. Sumá puntos acertando resultados y competí contra otros usuarios.</p>

                    <p className="mt-4">
                        Las predicciones podrán modificarse hasta el horario oficial
                        de inicio informado por Selecciona2. Al llegar dicho horario,
                        quedarán bloqueadas automáticamente, independientemente de que
                        el partido comience antes o después.
                    </p>

                    <p className="mt-4">
                        Los resultados finales se actualizarán una vez confirmados por
                        las fuentes oficiales. Este proceso puede demorar hasta 2 horas
                        luego de finalizado un encuentro.
                    </p>
                </>
            ),
        },
        {
            icon: <FaUsers />,
            title: "Ligas",
            content: (
                <>
                    <p>• Las ligas públicas son de acceso libre para cualquier usuario.</p>
                    <p>• Las ligas privadas requieren un código de invitación.</p>
                    <p>• Podés crear y/o unirte a tantas ligas como desees.</p>
                </>
            ),
        },
        {
            icon: <FaCrown />,
            title: "Sistema de puntos",
            content: (
                <>
                    <h4 className="font-bold text-white mt-2">Usuarios Free</h4>

                    <p className="mt-2">
                        Acertar correctamente el resultado de un partido otorga
                        <span className="font-bold text-green-400"> +1 punto</span>.
                    </p>

                    <p className="mt-2">
                        En partidos eliminatorios, se considera ganador al equipo
                        que avance de ronda, ya sea en tiempo reglamentario,
                        suplementario o penales.
                    </p>

                    <h4 className="font-bold text-white mt-6">Usuarios PRO</h4>

                    <p className="mt-2">
                        Acertar qué selección avanza de ronda otorga
                        <span className="font-bold text-green-400"> +1 punto</span>.
                    </p>

                    <p>
                        Acertar el resultado exacto otorga
                        <span className="font-bold text-green-400"> +2 puntos adicionales</span>.
                    </p>

                    <p className="mt-2">
                        Si se predice un empate en una fase eliminatoria,
                        también deberá indicarse qué selección ganará la
                        definición por penales.
                    </p>

                    <p className="mt-2">
                        Los puntos por resultado exacto se otorgarán únicamente
                        cuando el marcador final al término del tiempo
                        reglamentario y/o suplementario coincida exactamente
                        con la predicción realizada.
                    </p>
                </>
            ),
        },
        {
            icon: <FaTrophy />,
            title: "Bola de Cristal (PRO)",
            content: (
                <>
                    <p>
                        Los miembros PRO pueden participar de la Bola de Cristal,
                        con predicciones especiales como campeón, goleador,
                        selección revelación, selección decepción y más.
                    </p>

                    <p className="mt-4">
                        Cada predicción otorga una cantidad específica de puntos,
                        visible dentro de la propia sección.
                    </p>
                </>
            ),
        },
        {
            icon: <FaTrophy />,
            title: "Clasificaciones y ganadores",
            content: (
                <>
                    <p>
                        La clasificación de cada liga se ordenará según la
                        cantidad total de puntos obtenidos.
                    </p>

                    <p className="mt-4">
                        El ganador será el usuario que acumule más puntos al
                        finalizar el torneo.
                    </p>

                    <p className="mt-4">
                        En caso de empate en puntos, los usuarios compartirán
                        la misma posición en la clasificación final.
                    </p>
                </>
            ),
        },
        {
            icon: <FaShieldAlt />,
            title: "Premios y responsabilidad",
            content: (
                <>
                    <p>
                        Selecciona2 es una plataforma recreativa diseñada para
                        el entretenimiento de sus usuarios.
                    </p>

                    <p className="mt-4">
                        Salvo que se indique expresamente lo contrario por parte
                        de un organizador externo, Selecciona2 no entrega premios.
                    </p>

                    <p className="mt-4">
                        Los creadores de ligas pueden ofrecer premios bajo su
                        exclusiva responsabilidad.
                    </p>

                    <p className="mt-4">
                        Selecciona2 no organiza, administra, financia, garantiza
                        ni interviene en la entrega de premios ofrecidos por
                        terceros, y no será responsable por incumplimientos,
                        disputas o reclamos derivados de dichos ofrecimientos.
                    </p>

                    <p className="mt-4">
                        Selecciona2 podrá corregir resultados, puntajes o
                        clasificaciones cuando existan errores técnicos,
                        inconsistencias de datos o modificaciones provenientes
                        de las fuentes oficiales utilizadas por la plataforma.
                    </p>
                </>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-zinc-950 px-4 py-28">
            <div className="mx-auto max-w-5xl">

                {/* HERO */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8"
                >
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                            <FaBook size={22} />
                        </div>

                        <div>
                            <h1 className="text-3xl font-black text-white">
                                Reglas de Selecciona2
                            </h1>

                            <p className="text-zinc-400 mt-1">
                                Todo lo que necesitás saber para competir.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* SECTIONS */}
                <div className="grid gap-6">
                    {sections.map((section) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="text-green-400 text-xl">
                                    {section.icon}
                                </div>

                                <h2 className="text-xl font-bold text-white">
                                    {section.title}
                                </h2>
                            </div>

                            <div className="space-y-2 text-zinc-300 leading-relaxed">
                                {section.content}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}