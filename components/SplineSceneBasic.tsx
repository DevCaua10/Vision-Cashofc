'use client'
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "./ui/spotlight"
import { useState, useEffect } from "react"

export function SplineSceneBasic() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showSpotlight, setShowSpotlight] = useState(false); // estado para mostrar/esconder a bola

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Mensagem enviada com sucesso!');
  };

  return (
    <div className="antialiased bg-gradient-to-b from-black via-gray-950 to-black">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

     
      <section className="w-screen overflow-hidden">
  <Card
    className="w-screen h-[700px] bg-black/[0.96] relative overflow-hidden border-none rounded-none"
    onMouseEnter={() => setShowSpotlight(true)}
    onMouseLeave={() => setShowSpotlight(false)}
  >
    {showSpotlight && (
      <div
        className="pointer-events-none absolute w-[500px] h-[500px] rounded-full z-0"
        style={{
          top: `${mousePos.y - 250}px`,
          left: `${mousePos.x - 250}px`,
          background:
            "radial-gradient(circle, rgba(10, 168, 68, 0.9) 0%, rgba(255,255,255,0) 40%)",
          filter: "blur(0px)",
          transition: "transform 0.15s ease-out",
        }}
      />
    )}

    <div className="flex h-full">
      {/* Texto */}
      <div className="flex-1 pl-24 relative z-10 flex flex-col justify-center">
        <h1 className="text-6xl md:text-7xl font-extrabold text-white leading-tight">
          BEM-VINDO A
          <br />
          VISION <span className="text-green-600">CASH</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-semibold text-neutral-300 tracking-wider pl-4">
          A união entre tecnologia e inclusão.
        </p>
      </div>

      {/* Modelo 3D cobrindo horizontal inteira */}
      <div className="flex-1 relative w-full h-full">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>
    </div>
  </Card>
</section>

      {/* Features Section - Transição Suave */}
      <section id="features" className="py-16 px-4 md:px-12 lg:px-24">
        <div className="container mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-white">Tecnologia que </span>
              <span className="text-gradient">transforma vidas</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Desenvolvida com as mais avançadas tecnologias para proporcionar independência e segurança financeira.
            </p>
          </div>
         
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="feature-card bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-bolt text-2xl text-green-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Identificação Instantânea</h3>
              <p className="text-gray-400">
                Reconhece qualquer nota em menos de 1 segundo com precisão de 99.9%, anunciando o valor em voz alta e clara.
              </p>
            </div>
           
            <div className="feature-card bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-hand-holding-usd text-2xl text-green-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Multi-Moedas</h3>
              <p className="text-gray-400">
                Compatível com diversas moedas internacionais, perfeito para viajantes ou quem lida com câmbio frequentemente.
              </p>
            </div>
           
            <div className="feature-card bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-battery-full text-2xl text-green-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Bateria de Longa Duração</h3>
              <p className="text-gray-400">
                Até 30 dias de uso contínuo com uma única carga. Carregamento rápido via USB-C.
              </p>
            </div>
           
            <div className="feature-card bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-microphone-alt text-2xl text-green-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Voz Personalizável</h3>
              <p className="text-gray-400">
                Escolha entre diferentes vozes e idiomas. Volume ajustável para diferentes ambientes.
              </p>
            </div>
           
            <div className="feature-card bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-lock text-2xl text-green-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Segurança Máxima</h3>
              <p className="text-gray-400">
                Detecta notas falsas com tecnologia avançada de espectroscopia e padrões de segurança.
              </p>
            </div>
           
            <div className="feature-card bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-mobile-alt text-2xl text-green-400"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">App Companion</h3>
              <p className="text-gray-400">
                Conecte-se via Bluetooth para histórico de transações, configurações avançadas e atualizações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 px-4 md:px-12 lg:px-24">
        <div className="container mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-white">Simples como </span>
              <span className="text-gradient">1, 2, 3</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tecnologia avançada com usabilidade intuitiva para todos.
            </p>
          </div>
         
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-green-500/20 rounded-3xl blur-2xl"></div>
                <img src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                     alt="Money bill"
                     className="relative w-full max-w-md rounded-2xl shadow-2xl" />
              </div>
            </div>
           
            <div className="md:w-1/2 space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 text-black font-bold text-xl shadow-lg shadow-green-500/50">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Insira a Nota</h3>
                  <p className="text-gray-300">
                    Basta colocar a nota no slot de identificação. O dispositivo reconhece automaticamente a posição e orientação.
                  </p>
                </div>
              </div>
             
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 text-black font-bold text-xl shadow-lg shadow-green-500/50">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Análise Rápida</h3>
                  <p className="text-gray-300">
                    Nossa tecnologia patenteada escaneia a nota em milissegundos, verificando autenticidade e valor.
                  </p>
                </div>
              </div>
             
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 text-black font-bold text-xl shadow-lg shadow-green-500/50">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Resultado Imediato</h3>
                  <p className="text-gray-300">
                    O valor é anunciado claramente em voz alta. Opcionalmente, vibra para confirmar o valor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 px-4 md:px-12 lg:px-24">
        <div className="container mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-white">Vidas </span>
              <span className="text-gradient">transformadas</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Histórias reais de pessoas que recuperaram sua independência financeira.
            </p>
          </div>
         
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                       alt="Carlos Silva" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Carlos Silva</h4>
                  <p className="text-green-400">Professor</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "Depois de perder a visão, lidar com dinheiro se tornou um pesadelo. O VisionMoney me devolveu a confiança para fazer compras sozinho. Finalmente posso conferir meu troco sem depender de ninguém!"
              </p>
              <div className="mt-4 text-green-400">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
           
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                       alt="Ana Beatriz" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Ana Beatriz</h4>
                  <p className="text-green-400">Empresária</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "Como dona de um pequeno café, sempre precisei confiar nos funcionários para lidar com o caixa. Com o VisionMoney, tenho controle total sobre meu negócio novamente. A detecção de notas falsas é incrível!"
              </p>
              <div className="mt-4 text-green-400">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
           
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800/50">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
                       alt="Mariana Oliveira" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Mariana Oliveira</h4>
                  <p className="text-green-400">Estudante</p>
                </div>
              </div>
              <p className="text-gray-300 italic">
                "Nasci com baixa visão e sempre dependi dos outros para saber quanto dinheiro tinha. Agora, com meu VisionMoney, posso sair com amigos sem constrangimentos. É libertador!"
              </p>
              <div className="mt-4 text-green-400">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-12 lg:px-24">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Pronto para experimentar a <span className="text-gradient">liberdade financeira</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Agende uma demonstração gratuita em nosso estande na feira ou entre em contato para mais informações.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/50">
              Agendar Demonstração <i className="fas fa-calendar-check ml-2"></i>
            </button>
            <button className="border-2 border-green-500 text-green-500 hover:bg-green-500/10 font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105">
              Fale Conosco <i className="fas fa-comment-dots ml-2"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 md:px-12 lg:px-24">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                Visite nosso <span className="text-gradient">estande</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Estamos na Feira Internacional de Tecnologia Assistiva, stand B-42.
              </p>
             
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 text-white">Horário de Funcionamento:</h3>
                <ul className="text-gray-400 space-y-2">
                  <li className="flex items-center">
                    <i className="fas fa-calendar-day text-green-500 mr-3"></i>
                    15 a 20 de Outubro, 2023
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-clock text-green-500 mr-3"></i>
                    10:00 às 19:00
                  </li>
                </ul>
              </div>
             
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Contato Rápido:</h3>
                <ul className="text-gray-400 space-y-2">
                  <li className="flex items-center">
                    <i className="fas fa-phone-alt text-green-500 mr-3"></i>
                    +55 (11) 98765-4321
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-envelope text-green-500 mr-3"></i>
                    contato@visionmoney.com
                  </li>
                  <li className="flex items-center">
                    <i className="fab fa-whatsapp text-green-500 mr-3"></i>
                    WhatsApp: +55 (11) 98765-4321
                  </li>
                </ul>
              </div>
            </div>
           
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold mb-6 text-white">Deixe sua mensagem</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-gray-400 mb-2">Nome</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-400 mb-2">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  ></textarea>
                </div>
                <button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/50 w-full"
                >
                  Enviar Mensagem <i className="fas fa-paper-plane ml-2"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}