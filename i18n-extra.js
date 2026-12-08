// =====================================================================
// L BODY — tradução complementar (inglês e espanhol) das telas do aluno.
// Funciona por dicionário: troca o texto em português na tela quando o idioma não é PT.
// Não mexe no painel do professor.
// =====================================================================
(function () {
  const D = Object.create(null);           // pt -> [en, es]
  const add = (pt, en, es) => { D[pt] = [en, es]; };
  const L = () => (typeof currentLang !== 'undefined' ? currentLang : (localStorage.getItem('tl_lang') || 'pt'));
  const idx = () => (L() === 'en' ? 0 : 1);

  // ---------------- esqueci minha senha ----------------
  add('Esqueci minha senha', 'Forgot my password', 'Olvidé mi contraseña');
  add('Digite seu e-mail no campo acima e toque em "Esqueci minha senha" de novo.', 'Type your email in the field above and tap "Forgot my password" again.', 'Escribe tu correo en el campo de arriba y toca "Olvidé mi contraseña" otra vez.');
  add('Se esse e-mail estiver cadastrado, enviamos o link para criar uma nova senha. Confira também a caixa de spam.', 'If this email is registered, we sent you a link to create a new password. Also check your spam folder.', 'Si este correo está registrado, enviamos un enlace para crear una nueva contraseña. Revisa también la carpeta de spam.');
  add('Esse e-mail não parece válido. Confira e tente de novo.', 'This email does not look valid. Check it and try again.', 'Este correo no parece válido. Revísalo e inténtalo de nuevo.');
  add('Muitas tentativas. Aguarde alguns minutos e tente de novo.', 'Too many attempts. Wait a few minutes and try again.', 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.');
  add('Não foi possível enviar agora. Tente de novo ou peça ao professor para redefinir.', 'Could not send right now. Try again or ask your coach to reset it.', 'No se pudo enviar ahora. Inténtalo de nuevo o pide a tu entrenador que la restablezca.');

  // ---------------- navegação, início, geral ----------------
  [
    ['Sair', 'Log out', 'Salir'], ['Comunidade', 'Community', 'Comunidad'], ['Treinos', 'Workouts', 'Entrenos'], ['Treino', 'Workout', 'Entreno'],
    ['Início', 'Home', 'Inicio'], ['Perfil', 'Profile', 'Perfil'], ['Ranking', 'Ranking', 'Ranking'], ['Feed', 'Feed', 'Feed'], ['Chat', 'Chat', 'Chat'],
    ['Agenda', 'Schedule', 'Agenda'], ['Nutrição', 'Nutrition', 'Nutrición'], ['Feedback', 'Feedback', 'Feedback'], ['Evolução', 'Progress', 'Evolución'],
    ['Anamnese', 'Health form', 'Anamnesis'], ['Seus compromissos', 'Your appointments', 'Tus compromisos'], ['Protocolo em PDF', 'PDF protocol', 'Protocolo en PDF'],
    ['Da sua semana', 'About your week', 'De tu semana'], ['Medidas e fotos', 'Measurements and photos', 'Medidas y fotos'], ['Seu cadastro', 'Your profile form', 'Tu registro'],
    ['Voltar', 'Back', 'Volver'], ['Carregando...', 'Loading...', 'Cargando...'], ['Carregando mensagens...', 'Loading messages...', 'Cargando mensajes...'],
    ['Instale o L Body no seu celular', 'Install L Body on your phone', 'Instala L Body en tu celular'],
    ['Abra com 1 toque, direto da tela inicial, sem digitar link.', 'Open it with one tap, straight from your home screen.', 'Ábrela con un toque, directo desde la pantalla de inicio.'],
    ['Instalar agora', 'Install now', 'Instalar ahora'], ['Agora não', 'Not now', 'Ahora no'], ['Instalar o app no celular', 'Install the app on your phone', 'Instalar la app en el celular'],
    ['Ativar avisos no celular', 'Turn on phone alerts', 'Activar avisos en el celular'],
    ['Hora de trocar o treino', 'Time to change your workout', 'Hora de cambiar el entrenamiento'], ['Atualização do físico', 'Physique update', 'Actualización del físico'],
    ['Suas', 'Your', 'Tus'], ['conquistas', 'achievements', 'logros'], ['Desbloqueie todas as medalhas', 'Unlock all the badges', 'Desbloquea todas las medallas'],
    ['Notificações', 'Notifications', 'Notificaciones'],
    ['Não foi possível carregar seus treinos agora. Tente de novo em instantes.', 'We could not load your workouts right now. Please try again in a moment.', 'No pudimos cargar tus entrenamientos ahora. Inténtalo de nuevo en unos instantes.'],
    ['Os campeões dos meses anteriores', 'The champions of previous months', 'Los campeones de los meses anteriores'],
    ['aparecerão aqui a partir do', 'will appear here starting on', 'aparecerán aquí a partir del'],
    ['dia 1° do próximo mês!', 'the 1st of next month!', 'día 1° del próximo mes!'],
    ['Nenhuma atividade ainda.', 'No activity yet.', 'Aún no hay actividad.'], ['Seja o primeiro.', 'Be the first.', 'Sé el primero.'],
    ['Não foi possível salvar. Tente novamente.', 'Could not save. Please try again.', 'No se pudo guardar. Inténtalo de nuevo.'],
    ['Não foi possível enviar agora', 'Could not send right now', 'No se pudo enviar ahora'],
    ['Preparando o arquivo...', 'Preparing the file...', 'Preparando el archivo...'],
    ['Não foi possível abrir o arquivo', 'Could not open the file', 'No se pudo abrir el archivo'], ['Não foi possível abrir', 'Could not open', 'No se pudo abrir'],
    ['Dados salvos', 'Data saved', 'Datos guardados'], ['Mensagem enviada ao grupo', 'Message sent to the group', 'Mensaje enviado al grupo'], ['Apagar esta mensagem?', 'Delete this message?', '¿Borrar este mensaje?'],
    ['No iPhone (Safari): toque em Compartilhar (quadrado com seta) e depois em "Adicionar à Tela de Início".', 'On iPhone (Safari): tap Share (square with an arrow) and then "Add to Home Screen".', 'En iPhone (Safari): toca Compartir (cuadrado con flecha) y luego "Añadir a pantalla de inicio".'],
    ['No Android (Chrome): toque nos 3 pontinhos do navegador e depois em "Instalar app" ou "Adicionar à tela inicial".', 'On Android (Chrome): tap the 3 dots in the browser and then "Install app" or "Add to Home screen".', 'En Android (Chrome): toca los 3 puntos del navegador y luego "Instalar app" o "Añadir a la pantalla de inicio".'],
    ['concluiu mais um treino! O time não para 💪', 'completed another workout! The team never stops 💪', '¡completó otro entrenamiento! El equipo no para 💪'],
    ['começou o dia com disciplina! Foco total ☀️', 'started the day with discipline! Full focus ☀️', '¡empezó el día con disciplina! Foco total ☀️'],
    ['não deixou passar o lanche! Consistência em ação 🥗', 'didn\'t skip the snack! Consistency in action 🥗', '¡no se saltó la merienda! Consistencia en acción 🥗'],
    ['seguiu firme no almoço! Alimentação é treino também 🍽️', 'stayed on track at lunch! Nutrition is training too 🍽️', '¡siguió firme en el almuerzo! La nutrición también es entrenamiento 🍽️'],
    ['fechou o dia com chave de ouro! Missão cumprida 🌙', 'closed the day perfectly! Mission accomplished 🌙', '¡cerró el día perfectamente! Misión cumplida 🌙'],
    ['concluiu mais um cardio! Resistência elevada 🏃', 'completed another cardio session! Endurance rising 🏃', '¡completó otro cardio! Resistencia elevada 🏃'],
    ['garantiu a hidratação do dia! Corpo em alta performance 💧', 'nailed hydration today! Body at peak performance 💧', '¡garantizó la hidratación del día! Cuerpo en alto rendimiento 💧'],
    ['caprichou na alimentação saudável! 🍎', 'ate healthy today! 🍎', '¡se cuidó con la alimentación saludable! 🍎'],
    ['registrou o peso hoje ⚖️', 'logged weight today ⚖️', 'registró el peso hoy ⚖️'],
    ['postou o treino no feed 📸', 'posted a workout on the feed 📸', 'publicó el entrenamiento en el feed 📸'],
    ['compartilhou o treino de hoje 💪📸', 'shared today\'s workout 💪📸', 'compartió el entrenamiento de hoy 💪📸'],
    ['fez algo incrível!', 'did something amazing!', '¡hizo algo increíble!'],
    ['Ranking do', 'Team', 'Ranking del'], ['time', 'Ranking', 'equipo'],
    ['Abrir agenda', 'Open schedule', 'Abrir agenda'], ['Alterar', 'Change', 'Cambiar'],
    ['Avisos ativados', 'Alerts on', 'Avisos activados'], ['Avisos não ativados', 'Alerts not turned on', 'Avisos no activados'], ['Avisos não permitidos', 'Alerts not allowed', 'Avisos no permitidos'],
    ['Avisos ativados (neste aparelho só com o app aberto)', 'Alerts on (on this device only while the app is open)', 'Avisos activados (en este dispositivo solo con la app abierta)'],
    ['Seu aparelho não permite avisos', 'Your device does not allow alerts', 'Tu dispositivo no permite avisos'],
    ['Treinei hoje (+50 pts)', 'I trained today (+50 pts)', 'Entrené hoy (+50 pts)'],
    ['Basta 1 toque: marque seu treino. Ou registre 2 refeições.', 'Just one tap: mark your workout. Or log 2 meals.', 'Solo un toque: marca tu entreno. O registra 2 comidas.'],
    ['Sua meta de hoje', "Today's goal", 'Tu meta de hoy'],
    ['Como funcionam os pontos', 'How points work', 'Cómo funcionan los puntos'], ['Sons: ligados', 'Sounds: on', 'Sonidos: activados'], ['Sons: desligados', 'Sounds: off', 'Sonidos: desactivados'],
    ['Complete sua anamnese', 'Complete your health form', 'Completa tu anamnesis'],
    ['Seu cadastro completo ajuda o professor a montar o plano certo para você. Toque para preencher.', 'Your full profile helps your coach build the right plan for you. Tap to fill it in.', 'Tu registro completo ayuda al profesor a armar el plan correcto para ti. Toca para completarlo.'],
    ['Preencha o seu cadastro completo para o professor montar o seu plano.', 'Fill in your full profile so your coach can build your plan.', 'Completa tu registro para que el profesor arme tu plan.'],
    ['Próximo compromisso', 'Next appointment', 'Próximo compromiso'],
    ['Plano vencido', 'Plan expired', 'Plan vencido'], ['Treino vencido', 'Workout expired', 'Entreno vencido'],
    ['Plano vence hoje', 'Plan expires today', 'El plan vence hoy'], ['Treino vence hoje', 'Workout expires today', 'El entreno vence hoy'],
    ['(você)', '(you)', '(tú)'], ['Entendi', 'Got it', 'Entendido'], ['Cadastrar', 'Sign up', 'Registrarse'], ['Entrar', 'Log in', 'Entrar'], ['Senha', 'Password', 'Contraseña'],
    ['Prof.', 'Coach', 'Prof.'], ['Medalhas', 'Badges', 'Medallas'], ['Conquistas', 'Achievements', 'Logros'], ['Suas medalhas e marcos', 'Your badges and milestones', 'Tus medallas y logros'],
    ['Mês atual', 'This month', 'Mes actual'], ['Pontuação Geral', 'Overall score', 'Puntuación general'], ['Meses anteriores', 'Previous months', 'Meses anteriores'],
    ['Classificação', 'Standings', 'Clasificación'], ['Top alunos do L Body', 'Top L Body students', 'Mejores alumnos de L Body'],
    ['Seus treinos', 'Your workouts', 'Tus entrenos'], ['Minha', 'My', 'Mi'], ['Minhas', 'My', 'Mis'], ['rotina', 'routine', 'rutina'], ['agenda', 'schedule', 'agenda'],
    ['notificações', 'notifications', 'notificaciones'], ['evolução', 'progress', 'evolución'], ['anamnese', 'health form', 'anamnesis'], ['semana', 'week', 'semana'],
    ['nutricional', 'nutrition', 'nutricional'], ['Protocolo', 'Nutrition', 'Protocolo'], ['Feedback da', 'Weekly', 'Feedback de la'],
    ['Montada pelo seu professor, com a demonstração de cada exercício.', 'Built by your coach, with a demo of every exercise.', 'Armada por tu profesor, con la demostración de cada ejercicio.'],
    ['Você ainda não tem uma rotina ativa.', "You don't have an active routine yet.", 'Aún no tienes una rutina activa.'],
    ['Quando o seu professor atribuir um treino, ele aparece aqui.', 'When your coach assigns a workout, it shows up here.', 'Cuando tu profesor asigne un entreno, aparecerá aquí.'],
    ['Central', 'Notification center', 'Central'], ['Acompanhamento', 'Follow-up', 'Seguimiento'], ['Alimentação', 'Nutrition', 'Alimentación'],
    ['Cadastro completo', 'Full profile', 'Registro completo'],
    ['Tudo em dia.', 'All caught up.', 'Todo al día.'], ['Quando houver um aviso, ele aparece aqui.', 'When there is an alert, it shows up here.', 'Cuando haya un aviso, aparecerá aquí.'],
    ['Mensagem do professor', 'Message from your coach', 'Mensaje del profesor'], ['Resposta ao seu treino', 'Reply to your workout', 'Respuesta a tu entreno'],
    ['Resposta ao seu feedback semanal', 'Reply to your weekly feedback', 'Respuesta a tu feedback semanal'],
    ["Atualização", "Update", "Actualización"], ["Atualizar o meu", "Update my", "Actualizar mi"], ["físico", "physique", "físico"], ["Preencha o formulário e envie as fotos. Leva uns 3 minutos e vai direto para o seu professor.", "Fill in the form and send your photos. It takes about 3 minutes and goes straight to your coach.", "Completa el formulario y envía tus fotos. Toma unos 3 minutos y va directo a tu entrenador."], ["Peso em jejum (kg)", "Fasting weight (kg)", "Peso en ayunas (kg)"], ["Gordura (%) — opcional", "Body fat (%) — optional", "Grasa (%) — opcional"], ["Adesão ao protocolo (0 a 10)", "Protocol adherence (0 to 10)", "Adherencia al protocolo (0 a 10)"], ["Justificativa da nota de adesão", "Reason for your adherence score", "Motivo de tu nota de adherencia"], ["Altura (cm)", "Height (cm)", "Altura (cm)"], ["Como está a sua fome?", "How is your hunger?", "¿Cómo está tu hambre?"], ["Conseguiu cumprir a meta de cardio?", "Did you meet your cardio goal?", "¿Lograste cumplir la meta de cardio?"], ["Quantas refeições livres você teve?", "How many free meals did you have?", "¿Cuántas comidas libres tuviste?"], ["O que você percebeu de mudança no físico?", "What changes did you notice in your physique?", "¿Qué cambios notaste en tu físico?"], ["Como está a recuperação entre os treinos?", "How is your recovery between workouts?", "¿Cómo está tu recuperación entre entrenamientos?"], ["Sente que tem margem para mais volume de treino?", "Do you feel you have room for more training volume?", "¿Sientes que tienes margen para más volumen de entrenamiento?"], ["Tem tempo para fazer séries extras?", "Do you have time for extra sets?", "¿Tienes tiempo para hacer series extra?"], ["Está com dificuldade para progredir carga?", "Are you struggling to progress the load?", "¿Tienes dificultad para progresar la carga?"], ["Mais alguma coisa que queira contar?", "Anything else you want to tell us?", "¿Algo más que quieras contar?"], ["Celular na altura do tronco, boa iluminação, corpo todo à vista. As fotos ficam visíveis só para você e o professor.", "Phone at torso height, good lighting, full body in view. Photos are visible only to you and your coach.", "Celular a la altura del torso, buena iluminación, cuerpo completo a la vista. Las fotos solo las ven tú y tu entrenador."], ["Lado", "Side", "Lado"], ["Enviar atualização", "Send update", "Enviar actualización"], ["Enviando fotos...", "Sending photos...", "Enviando fotos..."], ["Informe o seu peso em jejum", "Enter your fasting weight", "Ingresa tu peso en ayunas"], ["Escolha a sua nota de adesão (0 a 10)", "Choose your adherence score (0 to 10)", "Elige tu nota de adherencia (0 a 10)"], ["Atualização enviada. Obrigado!", "Update sent. Thank you!", "¡Actualización enviada. Gracias!"], ["Não foi possível enviar agora. Tente de novo.", "Could not send right now. Try again.", "No se pudo enviar ahora. Inténtalo de nuevo."], ["Atualizar físico", "Update physique", "Actualizar físico"], ["Formulário e fotos", "Form and photos", "Formulario y fotos"], ["Atualizar agora ›", "Update now ›", "Actualizar ahora ›"],
    ["Fotos iniciais", "Initial photos", "Fotos iniciales"], ["Opcional, mas ajuda muito o professor. Fotos de frente, lado e costas, com boa iluminação. Elas ficam na sua Evolução, juntas com as fotos das atualizações do físico.", "Optional, but it helps your coach a lot. Front, side and back photos with good lighting. They stay in your Progress, together with the photos from your physique updates.", "Opcional, pero ayuda mucho a tu entrenador. Fotos de frente, lado y espalda con buena iluminación. Quedan en tu Evolución, junto con las fotos de las actualizaciones del físico."], ["Anamnese", "Anamnesis", "Anamnesis"], ["Foto avulsa", "Single photo", "Foto suelta"], ["Aeróbico", "Cardio", "Aeróbico"], ["Alternativo:", "Alternative:", "Alternativo:"],
    ["Frente", "Front", "Frente"],
    ["Foto de frente, braços colados ao corpo, sem contrair a musculatura. Certifique-se que é possível visualizar as coxas.", "Front photo, arms against your body, without flexing. Make sure your thighs are visible.", "Foto de frente, brazos pegados al cuerpo, sin contraer la musculatura. Asegúrate de que se vean los muslos."],
    ["Costas", "Back", "Espalda"],
    ["Foto de costas, braços colados ao corpo, sem contrair a musculatura. Certifique-se que é possível visualizar as coxas.", "Back photo, arms against your body, without flexing. Make sure your thighs are visible.", "Foto de espalda, brazos pegados al cuerpo, sin contraer la musculatura. Asegúrate de que se vean los muslos."],
    ["Foto de lado, braços levantados à frente do corpo formando um ângulo de 90° em relação ao tronco.", "Side photo, arms raised in front of your body at a 90° angle to your torso.", "Foto de lado, brazos levantados al frente del cuerpo formando un ángulo de 90° respecto al tronco."],
    ["Livre", "Free", "Libre"],
    ["Foto livre (não obrigatória). Para enviar vídeo, mande pelo WhatsApp.", "Free photo (optional). To send a video, send it via WhatsApp.", "Foto libre (opcional). Para enviar un video, mándalo por WhatsApp."],
    ["Para que possamos juntos alinhar metas e objetivos, iremos analisar sua composição corporal, por esta razão, algumas fotos precisam ser enviadas. Elas vão direto para o seu professor, e apenas a equipe tem acesso a elas.\n\nÉ importante tirar fotos do físico para que possamos analisar a composição corporal de forma subjetiva e acompanhar os resultados. Caso não se sinta à vontade de tirar as fotos, por favor, converse conosco!\n\nVestimenta recomendada:\n- Homens: Sem camiseta, de sunga ou shorts de academia na altura da cintura (subir o shorts o suficiente para ser possível visualizar a perna)\n- Mulheres: Biquíni\n\n- Celular na altura do tronco\n- Tente encontrar uma boa iluminação\n- Fique distante o suficiente para que seja possível visualizar o corpo todo", "So that we can align goals and objectives together, we will analyze your body composition, which is why some photos need to be sent. They go straight to your coach, and only the team has access to them.\n\nIt is important to take photos of your physique so we can analyze body composition subjectively and track results. If you do not feel comfortable taking the photos, please talk to us!\n\nRecommended clothing:\n- Men: Shirtless, in swim trunks or gym shorts at waist level (pull the shorts up enough so that the legs are visible)\n- Women: Bikini\n\n- Phone at torso height\n- Try to find good lighting\n- Stand far enough away so that your whole body is visible", "Para que podamos alinear juntos metas y objetivos, vamos a analizar tu composición corporal; por eso, es necesario enviar algunas fotos. Van directo a tu entrenador, y solo el equipo tiene acceso a ellas.\n\nEs importante tomar fotos del físico para poder analizar la composición corporal de forma subjetiva y acompañar los resultados. Si no te sientes cómodo(a) tomando las fotos, ¡por favor, habla con nosotros!\n\nVestimenta recomendada:\n- Hombres: Sin camiseta, en traje de baño o shorts de gimnasio a la altura de la cintura (sube el short lo suficiente para que se vean las piernas)\n- Mujeres: Bikini\n\n- Celular a la altura del torso\n- Intenta encontrar buena iluminación\n- Párate lo bastante lejos para que se vea todo el cuerpo"],
    ["Evite mandar áudios. No entanto, peço que evite o máximo possível. Dessa forma, conseguirei responder com agilidade tanto a você, quanto às demais pessoas da consultoria. Caso envie um áudio, irei considerar ser um assunto importante, e que demandará bastante tempo. Logo, irei demorar um pouco mais para responder para dar a devida atenção.", "Avoid sending voice messages. However, I ask that you avoid them as much as possible. This way I can respond quickly both to you and to the other people in the program. If you send an audio, I will consider it an important matter that will take a lot of time. So I will take a little longer to reply in order to give it the proper attention.", "Evita mandar audios. Sin embargo, te pido que los evites lo máximo posible. De esa forma, podré responder con agilidad tanto a ti como a las demás personas de la asesoría. Si envías un audio, consideraré que es un asunto importante y que demandará bastante tiempo. Por lo tanto, tardaré un poco más en responder para darle la debida atención."],
    ["Todo aquele(a) que ignorar as mensagens enviadas e não preencher os formulários de check-in não terá direito a renovação da consultoria. Por favor, entenda que o comprometimento com o nosso trabalho é um requisito para a permanência na consultoria.", "Anyone who ignores the messages sent and does not fill in the check-in forms will not be entitled to renew the program. Please understand that commitment to our work is a requirement to stay in the program.", "Quien ignore los mensajes enviados y no complete los formularios de check-in no tendrá derecho a la renovación de la asesoría. Por favor, entiende que el compromiso con nuestro trabajo es un requisito para permanecer en la asesoría."],
    ["As atualizações (e ajustes) do protocolo têm prazo de 72h úteis no máximo. Em dias úteis, você será respondido em no máximo 24h. No entanto, geralmente será antes que estes prazos estipulados.", "Protocol updates (and adjustments) take up to 72 business hours. On business days, you will be answered within 24 hours at most. However, it will usually be sooner than these stated deadlines.", "Las actualizaciones (y ajustes) del protocolo tienen un plazo de hasta 72 h hábiles. En días hábiles, recibirás respuesta en un máximo de 24 h. Sin embargo, generalmente será antes de esos plazos."],
    ["Entendo que as atualizações do físico podem demorar um pouco a serem respondidas, e que você talvez queira respondê-la em outro momento, e acabe esquecendo. Peço apenas que me avise que irá demorar a respondê-la. Caso contrário, se eu não identificar o preenchimento do formulário de atualização do físico em até 15 dias após o envio, será impossível atualizar o protocolo da sua consultoria.", "I understand that physique updates may take a while to answer, and that you may want to answer at another time and end up forgetting. I only ask that you let me know you will take longer. Otherwise, if I do not see the physique update form filled in within 15 days after it was sent, it will be impossible to update your program protocol.", "Entiendo que las actualizaciones del físico pueden tardar en ser respondidas, y que quizás quieras responderlas en otro momento y termines olvidándote. Solo te pido que me avises que vas a tardar. De lo contrario, si no veo el formulario de actualización del físico completado hasta 15 días después de su envío, será imposible actualizar el protocolo de tu asesoría."],
    ["Peço que não leve ao pessoal as regras acima, são apenas para a nossa boa convivência daqui para frente! Seguindo-as, tenho certeza que desenvolveremos uma ótima relação entre personal trainer e aluno(a).", "Please do not take the rules above personally; they are only for our good coexistence going forward! By following them, I am sure we will develop a great relationship between personal trainer and student.", "Te pido que no tomes las reglas anteriores como algo personal; ¡son solo para nuestra buena convivencia de ahora en adelante! Siguiéndolas, estoy seguro de que desarrollaremos una excelente relación entre entrenador personal y alumno(a)."],
    ["Para que possamos juntos alinhar novas metas e objetivos, irei analisar sua composição corporal, por esta razão, algumas fotos precisam ser enviadas. Elas vão direto para o seu professor, e só ele tem acesso a elas.\n\nVestimenta recomendada:\n- Homens: Sem camiseta, de sunga ou shorts de academia na altura da cintura (subir o shorts o suficiente para ser possível visualizar a perna)\n- Mulheres: Biquíni\n\n- Celular na altura do tronco\n- Tente encontrar uma boa iluminação\n- Fique distante o suficiente para que seja possível visualizar o corpo todo", "So that we can align new goals and objectives together, I will analyze your body composition, which is why some photos need to be sent. They go straight to your coach, and only they have access to them.\n\nRecommended clothing:\n- Men: Shirtless, in swim trunks or gym shorts at waist level (pull the shorts up enough so that the legs are visible)\n- Women: Bikini\n\n- Phone at torso height\n- Try to find good lighting\n- Stand far enough away so that your whole body is visible", "Para que podamos alinear juntos nuevas metas y objetivos, voy a analizar tu composición corporal; por eso, es necesario enviar algunas fotos. Van directo a tu entrenador, y solo él tiene acceso a ellas.\n\nVestimenta recomendada:\n- Hombres: Sin camiseta, en traje de baño o shorts de gimnasio a la altura de la cintura (sube el short lo suficiente para que se vean las piernas)\n- Mujeres: Bikini\n\n- Celular a la altura del torso\n- Intenta encontrar buena iluminación\n- Párate lo bastante lejos para que se vea todo el cuerpo"],
    ["- Nesta seção, busco entender como foi o mês que se passou e como as variáveis do protocolo podem ser ajustadas;\n- Utilizarei essas informações para atualizar seu protocolo (caso ainda esteja dentro do período contratado), então por favor, seja o mais detalhista possível;\n- Caso observe necessário, irei enviar algum detalhe do físico que verifiquei ser válido compartilhar. Se quiser, pode me pedir o feedback do que achei dos resultados desse período de tempo também!\n- As atualizações do protocolo podem levar até 72h úteis no máximo.", "- In this section, I want to understand how the past month went and how the protocol variables can be adjusted;\n- I will use this information to update your protocol (if you are still within the contracted period), so please be as detailed as possible;\n- If I find it necessary, I will send you some physique detail that I consider worth sharing. If you wish, you can also ask me for feedback on what I thought of the results of this period!\n- Protocol updates may take up to 72 business hours.", "- En esta sección busco entender cómo fue el mes que pasó y cómo se pueden ajustar las variables del protocolo;\n- Usaré esta información para actualizar tu protocolo (si aún estás dentro del período contratado), así que por favor, sé lo más detallista posible;\n- Si lo considero necesario, te enviaré algún detalle del físico que haya verificado que vale la pena compartir. Si quieres, ¡también puedes pedirme feedback sobre lo que pensé de los resultados de este período!\n- Las actualizaciones del protocolo pueden tardar hasta 72 h hábiles."],
    ["Coleta de dados pessoais", "Personal data collection", "Recopilación de datos personales"],
    ["Por meio deste formulário irei tentar extrair o máximo de informação possível para a montagem de seu plano alimentar. Por favor, não poupe informações: quanto mais específica sua dieta for, maiores as chances de sucesso! Caso necessário, pode ser que eu precise entrar em contato com você pelo WhatsApp para mais algumas informações.\n\nPode demorar um tempo considerável a ser respondido, então reserve um momento no seu dia em que não será interrompido.\n\nPor sorte, não é necessário repetir este processo com frequência. Iremos apenas atualizar algumas informações ao longo do tempo de acompanhamento.", "Through this form I will try to gather as much information as possible to put together your meal plan. Please do not hold back: the more specific your diet is, the greater the chances of success! If necessary, I may need to contact you via WhatsApp for some more information.\n\nIt may take a considerable amount of time to complete, so set aside a moment in your day when you will not be interrupted.\n\nLuckily, you do not need to repeat this process often. We will only update some information over the course of the coaching.", "Por medio de este formulario intentaré obtener la mayor cantidad de información posible para armar tu plan alimentario. Por favor, no te guardes información: ¡cuanto más específica sea tu dieta, mayores son las posibilidades de éxito! Si es necesario, puede que me ponga en contacto contigo por WhatsApp para pedirte más información.\n\nPuede tardar un tiempo considerable en responderse, así que reserva un momento de tu día en el que no te interrumpan.\n\nPor suerte, no es necesario repetir este proceso con frecuencia. Solo actualizaremos algunas informaciones a lo largo del acompañamiento."],
    ["Apenas para fins fiscais, preciso de algumas informações pessoais. Caso você seja menor de idade, por favor colocar informações do seu responsável.", "Only for tax purposes, I need some personal information. If you are a minor, please provide your guardian's information.", "Solo con fines fiscales, necesito algunos datos personales. Si eres menor de edad, por favor coloca los datos de tu responsable."],
    ["Qual o seu nome completo?", "What is your full name?", "¿Cuál es tu nombre completo?"],
    ["Qual foi o plano contratado por você?", "Which plan did you contract?", "¿Qué plan contrataste?"],
    ["Dieta", "Diet", "Dieta"],
    ["Treino", "Training", "Entrenamiento"],
    ["Dieta + Treino", "Diet + Training", "Dieta + Entrenamiento"],
    ["Qual sua data de nascimento?", "What is your date of birth?", "¿Cuál es tu fecha de nacimiento?"],
    ["Qual o seu número de telefone COM DDD?", "What is your phone number WITH area code?", "¿Cuál es tu número de teléfono CON código de área?"],
    ["Qual o seu melhor e-mail?", "What is your best e-mail?", "¿Cuál es tu mejor correo electrónico?"],
    ["Qual o seu CPF?", "What is your CPF (Brazilian tax ID)?", "¿Cuál es tu CPF (documento fiscal de Brasil)?"],
    ["Em qual estado você mora?", "Which state do you live in?", "¿En qué estado vives?"],
    ["Qual o seu endereço COMPLETO? (CEP, bairro, rua e número - TODOS OBRIGATORIAMENTE PARA FINS LEGAIS)", "What is your COMPLETE address? (ZIP code, neighborhood, street and number - ALL MANDATORY FOR LEGAL PURPOSES)", "¿Cuál es tu dirección COMPLETA? (código postal, barrio, calle y número - TODOS OBLIGATORIOS CON FINES LEGALES)"],
    ["Envio de fotos", "Photo upload", "Envío de fotos"],
    ["Coleta de dados pessoais 2", "Personal data collection 2", "Recopilación de datos personales 2"],
    ["Em poucas palavras, qual o seu objetivo?", "In a few words, what is your goal?", "En pocas palabras, ¿cuál es tu objetivo?"],
    ["Qual a sua altura (em metros)?", "What is your height (in meters)?", "¿Cuál es tu altura (en metros)?"],
    ["Qual o seu peso atual? e quando foi a última vez que se pesou? Você tem balança em casa?", "What is your current weight? And when was the last time you weighed yourself? Do you have a scale at home?", "¿Cuál es tu peso actual? ¿Y cuándo fue la última vez que te pesaste? ¿Tienes balanza en casa?"],
    ["Você teve alguma alteração de peso recente (últimos 3 meses)? Explique", "Have you had any recent weight change (last 3 months)? Explain", "¿Has tenido algún cambio de peso reciente (últimos 3 meses)? Explica"],
    ["Qual a sua ocupação (trabalho)?", "What is your occupation (job)?", "¿Cuál es tu ocupación (trabajo)?"],
    ["Qual a renda PER CAPITA (POR PESSOA) da sua residência? (Condições socioeconômicas são um fator importante a ser considerado na montagem de um protocolo visando a viabilidade/adesão a ele)", "What is the PER CAPITA (PER PERSON) income of your household? (Socioeconomic conditions are an important factor to consider when building a protocol, aiming at its feasibility/adherence)", "¿Cuál es el ingreso PER CÁPITA (POR PERSONA) de tu hogar? (Las condiciones socioeconómicas son un factor importante a considerar al armar un protocolo, buscando su viabilidad/adherencia)"],
    ["Menos que um salário mínimo (R$1.518,00)", "Less than one minimum wage (R$1,518.00)", "Menos de un salario mínimo (R$1.518,00)"],
    ["Dois salários mínimos (R$3.036,00)", "Two minimum wages (R$3,036.00)", "Dos salarios mínimos (R$3.036,00)"],
    ["Três salários mínimos (R$4.554,00)", "Three minimum wages (R$4,554.00)", "Tres salarios mínimos (R$4.554,00)"],
    ["Mais do que três salários mínimos", "More than three minimum wages", "Más de tres salarios mínimos"],
    ["Lista de patologias/sintomas", "List of pathologies/symptoms", "Lista de patologías/síntomas"],
    ["Algum sintoma que queira adicionar", "Any symptom you would like to add", "Algún síntoma que quieras agregar"],
    ["Quem cozinha suas refeições?", "Who cooks your meals?", "¿Quién cocina tus comidas?"],
    ["Você mora com quantas pessoas? Qual o parentesco de vocês (mora com pai, mãe, irmão, esposo/esposa)?", "How many people do you live with? What is your relationship (father, mother, sibling, spouse)?", "¿Con cuántas personas vives? ¿Cuál es el parentesco (padre, madre, hermano, esposo/esposa)?"],
    ["Em que nível estão suas fezes na escala de Bristol?", "What level are your stools on the Bristol scale?", "¿En qué nivel están tus heces en la escala de Bristol?"],
    ["Tipo 1", "Type 1", "Tipo 1"],
    ["Tipo 2", "Type 2", "Tipo 2"],
    ["Tipo 3", "Type 3", "Tipo 3"],
    ["Tipo 4", "Type 4", "Tipo 4"],
    ["Tipo 5", "Type 5", "Tipo 5"],
    ["Tipo 6", "Type 6", "Tipo 6"],
    ["Tipo 7", "Type 7", "Tipo 7"],
    ["Em que nível está a cor da sua urina na escala de Armstrong?", "What level is your urine color on the Armstrong scale?", "¿En qué nivel está el color de tu orina en la escala de Armstrong?"],
    ["Opções 1-3", "Options 1-3", "Opciones 1-3"],
    ["Opções 4-6", "Options 4-6", "Opciones 4-6"],
    ["Opções 7-8", "Options 7-8", "Opciones 7-8"],
    ["Coleta de dados de treinamento", "Training data collection", "Recopilación de datos de entrenamiento"],
    ["Qual exercício físico você pratica?", "Which physical exercise do you practice?", "¿Qué ejercicio físico practicas?"],
    ["Há quanto tempo você pratica este esporte?", "How long have you been practicing this sport?", "¿Hace cuánto tiempo practicas este deporte?"],
    ["Qual o tipo de academia que você frequenta?", "What type of gym do you attend?", "¿Qué tipo de gimnasio frecuentas?"],
    ["Academia de bairro", "Neighborhood gym", "Gimnasio de barrio"],
    ["Academia de rede", "Chain gym", "Gimnasio de cadena"],
    ["Centro de treinamento (CT)", "Training center (TC)", "Centro de entrenamiento (CT)"],
    ["Qual horário você treina?", "What time do you train?", "¿A qué hora entrenas?"],
    ["Com que frequência você o pratica?", "How often do you practice it?", "¿Con qué frecuencia lo practicas?"],
    ["1x na semana", "1x per week", "1 vez por semana"],
    ["2x na semana", "2x per week", "2 veces por semana"],
    ["3x na semana", "3x per week", "3 veces por semana"],
    ["4x na semana", "4x per week", "4 veces por semana"],
    ["5x na semana", "5x per week", "5 veces por semana"],
    ["6x na semana", "6x per week", "6 veces por semana"],
    ["7x na semana", "7x per week", "7 veces por semana"],
    ["Quanto tempo você tem disponível para praticar esse exercício físico dentro da sua rotina?", "How much time do you have available to practice this exercise within your routine?", "¿Cuánto tiempo tienes disponible para practicar este ejercicio físico dentro de tu rutina?"],
    ["Qual musculatura você tem maior enfoque em desenvolver atualmente?", "Which muscle group do you currently most want to develop?", "¿Qué musculatura tienes como mayor enfoque para desarrollar actualmente?"],
    ["Qual musculatura seria seu segundo maior enfoque em desenvolver atualmente?", "Which muscle group would be your second biggest focus to develop at the moment?", "¿Cuál sería tu segundo mayor enfoque muscular para desarrollar actualmente?"],
    ["Caso você pratique musculação, qual sua divisão de treino atual?", "If you do weight training, what is your current training split?", "Si practicas musculación, ¿cuál es tu división de entrenamiento actual?"],
    ["Dentro dessa divisão de treino, quais os exercícios e quantidade de séries de cada um deles?", "Within this split, which exercises and how many sets of each?", "Dentro de esa división, ¿cuáles son los ejercicios y cuántas series de cada uno?"],
    ["Você possui alguma limitação e/ou desconforto articular? Se sim, qual?", "Do you have any joint limitation and/or discomfort? If so, which?", "¿Tienes alguna limitación y/o molestia articular? Si es así, ¿cuál?"],
    ["Você fez/já fez uso de esteroides anabolizantes? Quais? Quais doses?", "Have you ever used anabolic steroids? Which ones? What doses?", "¿Usaste alguna vez esteroides anabólicos? ¿Cuáles? ¿Qué dosis?"],
    ["Você pratica algum esporte além dos mencionados acima? Se sim, com que frequência e duração?", "Do you practice any sport other than those mentioned above? If so, how often and for how long?", "¿Practicas algún deporte además de los mencionados arriba? Si es así, ¿con qué frecuencia y duración?"],
    ["Maquinário da academia", "Gym equipment", "Máquinas del gimnasio"],
    ["Caso você não tenha optado pelo plano com treinamento incluso, não é necessário que preencha os campos abaixo. Pode pular para a próxima sessão.", "If you did not choose the plan with training included, you do not need to fill in the fields below. You can skip to the next section.", "Si no elegiste el plan con entrenamiento incluido, no es necesario que completes los campos de abajo. Puedes pasar a la siguiente sección."],
    ["Quais aparelhos de costas você possui na sua academia?", "Which back machines does your gym have?", "¿Qué aparatos de espalda tiene tu gimnasio?"],
    ["Pullover Machine", "Pullover Machine", "Pullover Machine"],
    ["T-Bar Row", "T-Bar Row", "T-Bar Row"],
    ["Remada Pronada e/ou neutra", "Pronated and/or neutral grip row", "Remo prono y/o neutro"],
    ["Remada alta", "High row", "Remo alto"],
    ["Remada baixa", "Low row", "Remo bajo"],
    ["Quais aparelhos de peito você tem na sua academia?", "Which chest machines does your gym have?", "¿Qué aparatos de pecho tiene tu gimnasio?"],
    ["Supino reto máquina", "Machine flat chest press", "Press de pecho plano en máquina"],
    ["Supino declinado máquina", "Machine decline chest press", "Press declinado en máquina"],
    ["Supino reto deitado máquina", "Machine lying flat chest press", "Press plano acostado en máquina"],
    ["Supino inclinado máquina", "Machine incline chest press", "Press inclinado en máquina"],
    ["Chest Dips", "Chest Dips", "Chest Dips"],
    ["Quais máquinas de deltoide você tem na sua academia?", "Which shoulder machines does your gym have?", "¿Qué máquinas de deltoides tiene tu gimnasio?"],
    ["Desenvolvimento máquina (bateria de pesos)", "Machine shoulder press (weight stack)", "Press de hombros en máquina (pila de pesas)"],
    ["Desenvolvimento máquina (plate loaded)", "Machine shoulder press (plate loaded)", "Press de hombros en máquina (con discos)"],
    ["Elevação lateral máquina", "Machine lateral raise", "Elevación lateral en máquina"],
    ["Quais máquinas de membros inferiores você tem na sua academia?", "Which lower-body machines does your gym have?", "¿Qué máquinas de miembros inferiores tiene tu gimnasio?"],
    ["Pendulum Squat", "Pendulum Squat", "Pendulum Squat"],
    ["Hack Squat", "Hack Squat", "Hack Squat"],
    ["Leg Press Horizontal", "Horizontal Leg Press", "Prensa horizontal"],
    ["Elevação Pélvica", "Hip thrust (pelvic lift)", "Elevación pélvica"],
    ["Hip Press", "Hip Press", "Hip Press"],
    ["Belt Squat", "Belt Squat", "Belt Squat"],
    ["Faltou alguma máquina que você gostaria que estivesse no seu treinamento? Qual(is)?", "Was there any machine you would like to have in your training that was missing? Which?", "¿Faltó alguna máquina que te gustaría que estuviera en tu entrenamiento? ¿Cuál(es)?"],
    ["Hábitos de vida", "Lifestyle habits", "Hábitos de vida"],
    ["Nesta seção busco saber algumas informações que indiretamente podem afetar sua saúde e diretamente intervir na montagem do seu plano alimentar.", "In this section I want to know some information that can indirectly affect your health and directly influence building your meal plan.", "En esta sección busco saber algunas informaciones que pueden afectar indirectamente tu salud e intervenir directamente en el armado de tu plan alimentario."],
    ["Em uma escala de 0-10, quão reparador é o seu sono em média?", "On a scale of 0-10, how restorative is your sleep on average?", "En una escala de 0 a 10, ¿qué tan reparador es tu sueño en promedio?"],
    ["Quantas horas, em média, você dorme por noite?", "How many hours do you sleep per night, on average?", "¿Cuántas horas duermes por noche, en promedio?"],
    ["Alguma observação pertinente ao seu sono que queira adicionar?", "Any relevant observation about your sleep that you would like to add?", "¿Alguna observación pertinente sobre tu sueño que quieras agregar?"],
    ["Você fuma? Se sim, com que frequência?", "Do you smoke? If so, how often?", "¿Fumas? Si es así, ¿con qué frecuencia?"],
    ["Você consome bebidas alcoólicas? Se sim, com que frequência?", "Do you drink alcoholic beverages? If so, how often?", "¿Consumes bebidas alcohólicas? Si es así, ¿con qué frecuencia?"],
    ["Rotina", "Routine", "Rutina"],
    ["Esta é uma das partes mais importantes do formulário, por favor, seja o mais específico possível em suas respostas! Caso sua rotina seja EXATAMENTE igual em alguns dias da semana, pode escrever \"igual ao dia x\". Pode escrever em tópicos, caso fique mais fácil para você.\n\nExemplo:\n06:00 acordar, refeição 1, ir ao trabalho;\n08:00-12:00 trabalho presencial, não faço mais nenhuma refeição pela manhã;\n12:00 almoço no trabalho, levo marmitas de casa;\n14:00-16:00 trabalho;\n16:00-16:30 intervalo, como no trabalho;\n18:00 saio do trabalho;\n19:00 chego em casa e faço o pré-treino;\n20:00-21:30 jantar;\n22:00 pós-treino e lazer;\n23:30 dormir.", "This is one of the most important parts of the form, so please be as specific as possible in your answers! If your routine is EXACTLY the same on some days of the week, you can write \"same as day x\". You can write in bullet points if that is easier for you.\n\nExample:\n06:00 wake up, meal 1, go to work;\n08:00-12:00 on-site work, I do not eat any more meals in the morning;\n12:00 lunch at work, I bring food from home;\n14:00-16:00 work;\n16:00-16:30 break, I eat at work;\n18:00 leave work;\n19:00 get home and have my pre-workout;\n20:00-21:30 dinner;\n22:00 post-workout and leisure;\n23:30 sleep.", "Esta es una de las partes más importantes del formulario, ¡por favor, sé lo más específico posible en tus respuestas! Si tu rutina es EXACTAMENTE igual en algunos días de la semana, puedes escribir \"igual al día x\". Puedes escribir en puntos, si te resulta más fácil.\n\nEjemplo:\n06:00 despertar, comida 1, ir al trabajo;\n08:00-12:00 trabajo presencial, no hago ninguna otra comida por la mañana;\n12:00 almuerzo en el trabajo, llevo viandas de casa;\n14:00-16:00 trabajo;\n16:00-16:30 descanso, como en el trabajo;\n18:00 salgo del trabajo;\n19:00 llego a casa y hago el pre-entreno;\n20:00-21:30 cena;\n22:00 post-entreno y ocio;\n23:30 dormir."],
    ["Qual é a sua rotina na segunda-feira? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários", "What is your routine on Monday? From the time you wake up to the time you go to bed, be detailed and include times", "¿Cuál es tu rutina el lunes? Desde la hora que te despiertas hasta la hora que te acuestas, sé detallista e incluye horarios"],
    ["Qual é a sua rotina na terça-feira? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários", "What is your routine on Tuesday? From the time you wake up to the time you go to bed, be detailed and include times", "¿Cuál es tu rutina el martes? Desde la hora que te despiertas hasta la hora que te acuestas, sé detallista e incluye horarios"],
    ["Qual é a sua rotina na quarta-feira? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários", "What is your routine on Wednesday? From the time you wake up to the time you go to bed, be detailed and include times", "¿Cuál es tu rutina el miércoles? Desde la hora que te despiertas hasta la hora que te acuestas, sé detallista e incluye horarios"],
    ["Qual é a sua rotina na quinta-feira? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários", "What is your routine on Thursday? From the time you wake up to the time you go to bed, be detailed and include times", "¿Cuál es tu rutina el jueves? Desde la hora que te despiertas hasta la hora que te acuestas, sé detallista e incluye horarios"],
    ["Qual é a sua rotina na sexta-feira? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários", "What is your routine on Friday? From the time you wake up to the time you go to bed, be detailed and include times", "¿Cuál es tu rutina el viernes? Desde la hora que te despiertas hasta la hora que te acuestas, sé detallista e incluye horarios"],
    ["Qual é a sua rotina no sábado? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários", "What is your routine on Saturday? From the time you wake up to the time you go to bed, be detailed and include times", "¿Cuál es tu rutina el sábado? Desde la hora que te despiertas hasta la hora que te acuestas, sé detallista e incluye horarios"],
    ["Qual é a sua rotina no domingo? Da hora que acorda ao horário que vai dormir, seja detalhista e inclua horários", "What is your routine on Sunday? From the time you wake up to the time you go to bed, be detailed and include times", "¿Cuál es tu rutina el domingo? Desde la hora que te despiertas hasta la hora que te acuestas, sé detallista e incluye horarios"],
    ["Hábitos alimentares", "Eating habits", "Hábitos alimentarios"],
    ["Nesta seção busco saber um pouco mais sobre sua alimentação.", "In this section I want to know a little more about your eating.", "En esta sección busco saber un poco más sobre tu alimentación."],
    ["Você toma algum suplemento alimentar? Qual? Como (horários, doses)?", "Do you take any dietary supplement? Which? How (times, doses)?", "¿Tomas algún suplemento alimentario? ¿Cuál? ¿Cómo (horarios, dosis)?"],
    ["Você possui alguma alergia alimentar? Qual?", "Do you have any food allergy? Which?", "¿Tienes alguna alergia alimentaria? ¿Cuál?"],
    ["Você possui alguma intolerância alimentar? Qual?", "Do you have any food intolerance? Which?", "¿Tienes alguna intolerancia alimentaria? ¿Cuál?"],
    ["Qual alimento você não gosta? (não irei colocar no plano alimentar, pense com cuidado)", "Which food do you dislike? (I will not include it in the meal plan, think carefully)", "¿Qué alimento no te gusta? (no lo incluiré en el plan alimentario, piénsalo bien)"],
    ["Você come movido a ansiedade de forma frequente? Explique-me", "Do you frequently eat driven by anxiety? Explain to me", "¿Comes movido(a) por la ansiedad con frecuencia? Explícame"],
    ["Qual horário você realiza o café da manhã? O que geralmente você come? Onde você come (casa, trabalho, escola)? Seja o mais específico possível.", "What time do you have breakfast? What do you usually eat? Where do you eat (home, work, school)? Be as specific as possible.", "¿A qué hora desayunas? ¿Qué sueles comer? ¿Dónde comes (casa, trabajo, escuela)? Sé lo más específico posible."],
    ["Qual horário você realiza o lanche do meio da manhã? O que geralmente você come? Onde você come (casa, trabalho, escola)? Seja o mais específico possível", "What time do you have your mid-morning snack? What do you usually eat? Where do you eat (home, work, school)? Be as specific as possible", "¿A qué hora haces tu merienda de media mañana? ¿Qué sueles comer? ¿Dónde comes (casa, trabajo, escuela)? Sé lo más específico posible"],
    ["Qual horário você realiza o almoço? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível", "What time do you have lunch? What do you usually eat? Where do you eat (home, restaurant, work, school)? Be as specific as possible", "¿A qué hora almuerzas? ¿Qué sueles comer? ¿Dónde comes (casa, restaurante, trabajo, escuela)? Sé lo más específico posible"],
    ["Qual horário você realiza a refeição do meio da tarde? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível", "What time do you have your mid-afternoon meal? What do you usually eat? Where do you eat (home, restaurant, work, school)? Be as specific as possible", "¿A qué hora haces tu comida de media tarde? ¿Qué sueles comer? ¿Dónde comes (casa, restaurante, trabajo, escuela)? Sé lo más específico posible"],
    ["No final da tarde/começo da noite você:", "In the late afternoon/early evening you:", "A finales de la tarde/inicio de la noche tú:"],
    ["Janta (como se fosse um 2° almoço)", "Have dinner (as if it were a second lunch)", "Cenas (como si fuera un segundo almuerzo)"],
    ["Faz lanches (pão, crepioca, tapioca, bolo, suco...)", "Have snacks (bread, crepioca, tapioca, cake, juice...)", "Haces meriendas (pan, crepioca, tapioca, pastel, jugo...)"],
    ["Qual horário você realiza seu jantar? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível", "What time do you have dinner? What do you usually eat? Where do you eat (home, restaurant, work, school)? Be as specific as possible", "¿A qué hora cenas? ¿Qué sueles comer? ¿Dónde comes (casa, restaurante, trabajo, escuela)? Sé lo más específico posible"],
    ["Qual horário você realiza sua ceia? O que geralmente você come? Onde você come (casa, restaurante, trabalho, escola)? Seja o mais específico possível", "What time do you have your bedtime snack? What do you usually eat? Where do you eat (home, restaurant, work, school)? Be as specific as possible", "¿A qué hora haces tu colación antes de dormir? ¿Qué sueles comer? ¿Dónde comes (casa, restaurante, trabajo, escuela)? Sé lo más específico posible"],
    ["Você tem o hábito de pesar o que come? Possui uma balança de cozinha em casa?", "Do you have the habit of weighing your food? Do you have a kitchen scale at home?", "¿Tienes el hábito de pesar lo que comes? ¿Tienes balanza de cocina en casa?"],
    ["Você faz uso de algum medicamento de forma contínua? Qual? Qual a dose?", "Do you take any medication on a continuous basis? Which? What dose?", "¿Usas algún medicamento de forma continua? ¿Cuál? ¿Qué dosis?"],
    ["Você já passou por algum procedimento cirúrgico? Conte-me sobre", "Have you ever had surgery? Tell me about it", "¿Has pasado alguna vez por un procedimiento quirúrgico? Cuéntame"],
    ["Existe algum alimento, mesmo que não seja considerado \"saudável\" que você gostaria muito que estivesse na sua dieta? (faremos o possível para encaixá-lo)", "Is there any food, even one not considered \"healthy\", that you would really like to have in your diet? (we will do our best to fit it in)", "¿Existe algún alimento, aunque no se considere \"saludable\", que te gustaría mucho que estuviera en tu dieta? (haremos lo posible por incluirlo)"],
    ["Especifique um pouco mais sobre seu objetivo: Há algum número que tenha em mente? Algum físico te inspira? Seu foco é ganho de massa? Perda de gordura?\n\nDiscorra sobre:", "Tell me a bit more about your goal: Do you have a number in mind? Does any physique inspire you? Is your focus gaining muscle mass? Losing fat?\n\nTalk about:", "Especifica un poco más sobre tu objetivo: ¿Tienes algún número en mente? ¿Algún físico te inspira? ¿Tu foco es ganar masa? ¿Perder grasa?\n\nCuéntame sobre:"],
    ["Regras da consultoria", "Program rules", "Reglas de la asesoría"],
    ["Abaixo, irei listar as regras para permanência na consultoria e podermos desenvolver a melhor relação possível entre personal trainer e aluno(a).", "Below, I will list the rules for staying in the program so that we can develop the best possible relationship between personal trainer and student.", "A continuación, enumeraré las reglas para permanecer en la asesoría y poder desarrollar la mejor relación posible entre entrenador personal y alumno(a)."],
    ["Está ciente das regras da consultoria? Sim, declaro estar ciente das regras da consultoria", "Are you aware of the program rules? Yes, I declare that I am aware of the program rules", "¿Estás al tanto de las reglas de la asesoría? Sí, declaro estar al tanto de las reglas de la asesoría"],
    ["Gostaria de justificar sua resposta dada acima?", "Would you like to justify your answer above?", "¿Quieres justificar tu respuesta anterior?"],
    ["Qual sua altura?", "What is your height?", "¿Cuál es tu altura?"],
    ["Você saberia me relatar seu peso em jejum?", "Could you tell me your fasting weight?", "¿Podrías informarme tu peso en ayunas?"],
    ["Em relação a meta de cardio, está conseguindo fazê-la? A quantidade estipulada está dentro da sua rotina?", "Regarding the cardio goal, are you able to do it? Is the set amount within your routine?", "Respecto a la meta de cardio, ¿estás logrando cumplirla? ¿La cantidad establecida cabe en tu rutina?"],
    ["Como foram as suas refeições livres (frequência e escolhas alimentares)?", "How were your free meals (frequency and food choices)?", "¿Cómo fueron tus comidas libres (frecuencia y elecciones alimentarias)?"],
    ["Como foi sua auto percepção das mudanças do seu físico esse mês?", "How was your self-perception of your physique changes this month?", "¿Cómo fue tu autopercepción de los cambios de tu físico este mes?"],
    ["Como está a sua recuperação entre uma sessão de treino e outra? Sentindo-se 100% recuperado(a)?", "How is your recovery between one training session and another? Do you feel 100% recovered?", "¿Cómo está tu recuperación entre una sesión de entrenamiento y otra? ¿Te sientes 100% recuperado(a)?"],
    ["Sente que há margem para progressão de volume de treino (mais séries) em alguma musculatura? Se sim, qual(is)?", "Do you feel there is room to progress training volume (more sets) in any muscle group? If so, which?", "¿Sientes que hay margen para progresar el volumen de entrenamiento (más series) en alguna musculatura? Si es así, ¿cuál(es)?"],
    ["Caso tenha respondido sim para a pergunta acima, você possui tempo para fazer essas séries a mais?", "If you answered yes to the question above, do you have time to do these extra sets?", "Si respondiste que sí a la pregunta anterior, ¿tienes tiempo para hacer esas series adicionales?"],
    ["Alguma dificuldade em progredir carga em algum exercício específico?", "Any difficulty progressing load on a specific exercise?", "¿Alguna dificultad para progresar la carga en algún ejercicio específico?"],
    ["Gostaria de acrescentar algo?", "Would you like to add anything?", "¿Quieres agregar algo?"],
    ["Qual é o seu nome completo?", "What is your full name?", "¿Cuál es tu nombre completo?"],
    ["De 0-10, qual nota você daria a sua adesão no último mês ao protocolo atual (Seja honesto(a) não só comigo, para principalmente consigo)", "From 0-10, what score would you give your adherence to the current protocol last month? (Be honest, not only with me but mainly with yourself)", "De 0 a 10, ¿qué nota le darías a tu adherencia al protocolo actual durante el último mes? (Sé honesto(a) no solo conmigo, sino principalmente contigo)"],
    ["Parte 1", "Part 1", "Parte 1"],
    ["Parte 2", "Part 2", "Parte 2"],
    ["Parte 3 · opcional", "Part 3 · optional", "Parte 3 · opcional"],
    ["Atualização mensal", "Monthly update", "Actualización mensual"],
    ["Para ficar ainda mais completo", "To make it even more complete", "Para que quede aún más completo"],
    ["Estas perguntas são opcionais, mas ajudam o seu professor a acompanhar melhor a sua evolução.", "These questions are optional, but they help your coach follow your progress more closely.", "Estas preguntas son opcionales, pero ayudan a tu entrenador a seguir mejor tu evolución."],
    ["Peso atual (kg)", "Current weight (kg)", "Peso actual (kg)"],
    ["Medidas (cm)", "Measurements (cm)", "Medidas (cm)"],
    ["Teve alguma dor ou lesão nesse mês? Onde e como foi?", "Did you have any pain or injury this month? Where and how was it?", "¿Tuviste algún dolor o lesión este mes? ¿Dónde y cómo fue?"],
    ["Como foi o seu sono nesse mês? (1 a 5)", "How was your sleep this month? (1 to 5)", "¿Cómo fue tu sueño este mes? (1 a 5)"],
    ["Como foi o seu nível de estresse nesse mês? (1 a 5, sendo 5 muito estressado)", "How was your stress level this month? (1 to 5, where 5 is very stressed)", "¿Cómo fue tu nivel de estrés este mes? (1 a 5, siendo 5 muy estresado)"],
    ["Quantos treinos você fez por semana, em média?", "How many workouts did you do per week, on average?", "¿Cuántos entrenamientos hiciste por semana, en promedio?"],
    ["Nota de adesão à dieta no último mês (1 a 10)", "Diet adherence score last month (1 to 10)", "Nota de adherencia a la dieta el último mes (1 a 10)"],
    ["Nota de adesão ao treino no último mês (1 a 10)", "Training adherence score last month (1 to 10)", "Nota de adherencia al entrenamiento el último mes (1 a 10)"],
    ["Qual a sua meta para o próximo ciclo?", "What is your goal for the next cycle?", "¿Cuál es tu meta para el próximo ciclo?"],
    ["Quer o feedback do professor sobre os resultados desse período?", "Do you want your coach's feedback on the results of this period?", "¿Quieres el feedback del entrenador sobre los resultados de este período?"],
    ["Sim, quero o feedback", "Yes, I want the feedback", "Sí, quiero el feedback"],
    ["Não precisa", "No need", "No hace falta"],
    ["Modelo de envio de fotos 1, 2 e 3", "Photo submission model 1, 2 and 3", "Modelo de envío de fotos 1, 2 y 3"],
    ["Modelo de envio de fotos: frente, costas e lado com o braço levantado", "Photo model: front, back and side with the arm raised", "Modelo de fotos: frente, espalda y lado con el brazo levantado"],
    ["Atualização do", "Update of the", "Actualización del"],
    ["Informe o seu nome completo", "Enter your full name", "Ingresa tu nombre completo"],
    ["Escolha a nota de adesão (1 a 10)", "Choose the adherence score (1 to 10)", "Elige la nota de adherencia (1 a 10)"],
    ["Quer o feedback do professor sobre os seus resultados desse período?", "Do you want your coach's feedback on your results for this period?", "¿Quieres el feedback del entrenador sobre tus resultados de este período?"], ["Dor Articular (não induzida por exercício)", "Joint pain (not caused by exercise)", "Dolor articular (no inducido por ejercicio)"],
    ['Treino novo disponível', 'New workout available', 'Nuevo entrenamiento disponible'], ['Seu professor liberou um treino novo para você. Confira.', 'Your coach released a new workout for you. Check it out.', 'Tu entrenador liberó un nuevo entrenamiento para ti. Revísalo.'],
    ['Dieta nova disponível', 'New diet available', 'Nueva dieta disponible'], ['Seu professor liberou uma dieta nova para você. Confira.', 'Your coach released a new diet for you. Check it out.', 'Tu entrenador liberó una nueva dieta para ti. Revísala.'],
    ['Resposta à sua atualização do físico', 'Reply to your physique update', 'Respuesta a tu actualización del físico'], ['O professor viu a sua atualização do físico.', 'Your coach saw your physique update.', 'Tu entrenador vio tu actualización del físico.'],
    ['Protocolo nutricional', 'Nutrition protocol', 'Protocolo nutricional'],['Seu protocolo nutricional foi atualizado.', 'Your nutrition protocol was updated.', 'Tu protocolo nutricional fue actualizado.'],
    ['Feedback da semana', 'Weekly feedback', 'Feedback de la semana'], ['Conte ao professor como foi a sua semana. Leva 1 minuto.', 'Tell your coach how your week went. It takes 1 minute.', 'Cuéntale al profesor cómo fue tu semana. Toma 1 minuto.'],
    ['Compromisso hoje', 'Appointment today', 'Compromiso hoy'], ['Compromisso amanhã', 'Appointment tomorrow', 'Compromiso mañana'], ['Treino presencial', 'In-person workout', 'Entreno presencial'],
    ['Meta com prazo vencido', 'Goal past its deadline', 'Meta con plazo vencido'], ['Meta perto do prazo', 'Goal close to its deadline', 'Meta cerca del plazo'],
    // ---------------- agenda ----------------
    ['Minha agenda', 'My schedule', 'Mi agenda'], ['Horário fixo', 'Fixed time', 'Horario fijo'], ['Anteriores', 'Previous', 'Anteriores'],
    ['Nenhum compromisso marcado.', 'No appointments scheduled.', 'Ningún compromiso agendado.'],
    ['Quando o seu professor marcar qualquer compromisso com você (treino presencial, avaliação física, troca de treino e outros), ele aparece aqui e você recebe o aviso.',
     'When your coach schedules any appointment with you (in-person workout, physical assessment, workout change and more), it shows up here and you get an alert.',
     'Cuando tu profesor agende cualquier compromiso contigo (entreno presencial, evaluación física, cambio de entreno y otros), aparecerá aquí y recibirás el aviso.'],
    ['Hoje', 'Today', 'Hoy'], ['Amanhã', 'Tomorrow', 'Mañana'], ['realizado', 'done', 'realizado'],
    // ---------------- feedback semanal ----------------
    ['Como foi a sua dedicação nos treinos?', 'How was your dedication to training?', '¿Cómo fue tu dedicación en los entrenos?'],
    ['Como foi a sua alimentação?', 'How was your nutrition?', '¿Cómo fue tu alimentación?'], ['Como foi o seu sono?', 'How was your sleep?', '¿Cómo fue tu sueño?'],
    ['Como esteve a sua energia?', 'How was your energy?', '¿Cómo estuvo tu energía?'],
    ['Peso de hoje (kg) — opcional', "Today's weight (kg) — optional", 'Peso de hoy (kg) — opcional'], ['Dores ou desconfortos', 'Pain or discomfort', 'Dolores o molestias'],
    ['Algo doeu ou incomodou?', 'Did anything hurt or bother you?', '¿Algo dolió o molestó?'], ['Comentário para o professor', 'Comment for your coach', 'Comentario para el profesor'],
    ['O que mais quer contar?', 'Anything else to share?', '¿Qué más quieres contar?'], ['Enviar feedback', 'Send feedback', 'Enviar feedback'], ['Atualizar feedback', 'Update feedback', 'Actualizar feedback'],
    ['Resposta do professor', 'Coach reply', 'Respuesta del profesor'], ['Sem resposta ainda', 'No reply yet', 'Sin respuesta aún'],
    ['Avalie os quatro itens de 1 a 5', 'Rate all four items from 1 to 5', 'Evalúa los cuatro puntos de 1 a 5'],
    ['Feedback enviado. Obrigado!', 'Feedback sent. Thank you!', '¡Feedback enviado. Gracias!'], ['Enviando...', 'Sending...', 'Enviando...'],
    ['Treinos', 'Workouts', 'Entrenos'], ['Sono', 'Sleep', 'Sueño'], ['Energia', 'Energy', 'Energía'],
    // ---------------- nutrição ----------------
    ['Seu protocolo nutricional ainda não foi enviado.', 'Your nutrition protocol has not been sent yet.', 'Tu protocolo nutricional aún no fue enviado.'],
    ['Quando o professor anexar o PDF, ele aparece aqui.', 'When your coach attaches the PDF, it shows up here.', 'Cuando el profesor adjunte el PDF, aparecerá aquí.'],
    ['Abrir PDF', 'Open PDF', 'Abrir PDF'], ['Baixar', 'Download', 'Descargar'],
    // ---------------- treinos (aluno) ----------------
    ['Rotinas', 'Routines', 'Rutinas'], ['Rotina', 'Routine', 'Rutina'], ['Orientações gerais', 'General guidance', 'Orientaciones generales'], ['Evolução', 'Progress', 'Evolución'],
    ['Feedbacks', 'Feedback', 'Feedbacks'], ['Ver treino', 'View workout', 'Ver entreno'], ['Iniciar', 'Start', 'Iniciar'],
    ['Você ainda não realizou esse treino', "You haven't done this workout yet", 'Aún no realizaste este entreno'],
    ['Você está no modo visualização.', 'You are in view mode.', 'Estás en modo vista.'], ['Toque em INICIAR para começar seu treino.', 'Tap START to begin your workout.', 'Toca INICIAR para empezar tu entreno.'],
    ['Finalizar treino', 'Finish workout', 'Finalizar entreno'], ['Cancelar treino', 'Cancel workout', 'Cancelar entreno'], ['Editar', 'Edit', 'Editar'],
    ['Concluir treino', 'Complete workout', 'Completar entreno'], ['Tempo de treino', 'Workout time', 'Tiempo de entreno'],
    ['O que você achou dessa atividade?', 'How was this workout?', '¿Qué te pareció esta actividad?'], ['Selecione', 'Select', 'Selecciona'],
    ['Deixe seu comentário aqui', 'Leave your comment here', 'Deja tu comentario aquí'], ['Seu comentário aqui', 'Your comment here', 'Tu comentario aquí'],
    ['Concluir', 'Done', 'Completar'], ['Salvando...', 'Saving...', 'Guardando...'], ['Parabéns!', 'Congratulations!', '¡Felicidades!'],
    ['Você concluiu o seu treino.', 'You finished your workout.', 'Completaste tu entreno.'], ['Fechar', 'Close', 'Cerrar'],
    ['Intervalo', 'Rest', 'Descanso'], ['Zerar', 'Reset', 'Reiniciar'], ['Continuar', 'Continue', 'Continuar'], ['Descanso finalizado', 'Rest finished', 'Descanso terminado'],
    ['Muito leve', 'Very light', 'Muy ligero'], ['Leve', 'Light', 'Ligero'], ['Moderada', 'Moderate', 'Moderada'], ['Pouco intensa', 'Slightly intense', 'Poco intensa'],
    ['Intensa', 'Intense', 'Intensa'], ['Muito intensa', 'Very intense', 'Muy intensa'], ['Muito, muito intensa', 'Extremely intense', 'Extremadamente intensa'], ['Exaustão máxima', 'Maximum exhaustion', 'Agotamiento máximo'],
    ['Bi-set', 'Superset', 'Biserie'], ['Série combinada', 'Combined set', 'Serie combinada'], ['Tri-set', 'Tri-set', 'Triserie'], ['Pirâmide crescente', 'Ascending pyramid', 'Pirámide creciente'], ['Pirâmide decrescente', 'Descending pyramid', 'Pirámide decreciente'],
    ['Drop-set', 'Drop set', 'Drop set'], ['Rest-pause', 'Rest-pause', 'Rest-pause'], ['Isometria', 'Isometric hold', 'Isometría'], ['Unilateral', 'Unilateral', 'Unilateral'], ['Falha', 'To failure', 'Al fallo'],
    ['Salvando sua evolução...', 'Saving your progress...', 'Guardando tu evolución...'],
    ['Isometria: mantenha a posição, sem se mover', 'Isometric: hold the position, do not move', 'Isometría: mantén la posición, sin moverte'],
    // ---------------- anamnese ----------------
    ['Voltar', 'Back', 'Volver'], ['Concluir', 'Finish', 'Terminar'],
    ['Dados pessoais', 'Personal details', 'Datos personales'], ['Objetivo e saúde', 'Goal and health', 'Objetivo y salud'], ['Treinamento', 'Training', 'Entrenamiento'],
    ['Hábitos de vida', 'Lifestyle', 'Hábitos de vida'], ['Rotina', 'Routine', 'Rutina'], ['Hábitos alimentares', 'Eating habits', 'Hábitos alimentarios'], ['Regras da consultoria', 'Coaching rules', 'Reglas de la asesoría'],
    ['Usamos apenas para o seu cadastro e contrato. Se for menor de idade, preencha com os dados do responsável.', 'We only use this for your registration and contract. If you are a minor, fill in your guardian’s details.', 'Solo lo usamos para tu registro y contrato. Si eres menor de edad, completa con los datos del responsable.'],
    ['Quanto mais detalhes, melhor o seu plano.', 'The more detail, the better your plan.', 'Cuantos más detalles, mejor tu plan.'],
    ['Uma das partes mais importantes. Da hora que acorda ao horário que vai dormir, com horários. Se for igual a outro dia, escreva "igual ao dia x".', 'One of the most important parts. From the time you wake up until you go to bed, with times. If it is the same as another day, write "same as day x".', 'Una de las partes más importantes. Desde que te despiertas hasta que te duermes, con horarios. Si es igual a otro día, escribe "igual al día x".'],
    ['Seja o mais específico possível: horário, o que come e onde.', 'Be as specific as possible: time, what you eat and where.', 'Sé lo más específico posible: horario, qué comes y dónde.'],
    ['Para termos a melhor relação entre personal e aluno.', 'So we can have the best coach–student relationship.', 'Para tener la mejor relación entre entrenador y alumno.'],
    ['Nome completo', 'Full name', 'Nombre completo'], ['Plano contratado', 'Plan hired', 'Plan contratado'], ['Data de nascimento', 'Date of birth', 'Fecha de nacimiento'], ['Telefone com DDD', 'Phone with area code', 'Teléfono con código de área'],
    ['CPF', 'Tax ID (CPF)', 'CPF'], ['Estado onde mora', 'State where you live', 'Estado donde vives'], ['Endereço completo (CEP, bairro, rua e número)', 'Full address (ZIP code, neighborhood, street and number)', 'Dirección completa (código postal, barrio, calle y número)'],
    ['Em poucas palavras, qual o seu objetivo?', 'In a few words, what is your goal?', 'En pocas palabras, ¿cuál es tu objetivo?'], ['Altura (em metros)', 'Height (in meters)', 'Altura (en metros)'],
    ['Peso atual. Quando foi a última vez que se pesou? Tem balança em casa?', 'Current weight. When did you last weigh yourself? Do you have a scale at home?', 'Peso actual. ¿Cuándo fue la última vez que te pesaste? ¿Tienes balanza en casa?'],
    ['Teve alteração de peso nos últimos 3 meses? Explique', 'Any weight change in the last 3 months? Explain', '¿Tuviste cambios de peso en los últimos 3 meses? Explica'],
    ['Qual a sua ocupação (trabalho)?', 'What is your occupation (job)?', '¿Cuál es tu ocupación (trabajo)?'], ['Renda per capita (por pessoa) da sua residência', 'Per capita income (per person) of your household', 'Ingreso per cápita (por persona) de tu hogar'],
    ['Sintomas: com que frequência você sente cada um?', 'Symptoms: how often do you feel each one?', 'Síntomas: ¿con qué frecuencia sientes cada uno?'], ['Algum sintoma que queira adicionar?', 'Any other symptom you want to add?', '¿Algún síntoma que quieras agregar?'],
    ['Quem cozinha suas refeições?', 'Who cooks your meals?', '¿Quién cocina tus comidas?'], ['Mora com quantas pessoas? Qual o parentesco?', 'How many people do you live with? What is your relationship?', '¿Con cuántas personas vives? ¿Qué parentesco?'],
    ['Nível das suas fezes na escala de Bristol (1 a 7)', 'Stool type on the Bristol scale (1 to 7)', 'Tipo de heces en la escala de Bristol (1 a 7)'], ['Cor da sua urina na escala de Armstrong (1 a 8)', 'Urine color on the Armstrong scale (1 to 8)', 'Color de tu orina en la escala de Armstrong (1 a 8)'],
    ['Qual exercício físico você pratica?', 'What exercise do you do?', '¿Qué ejercicio físico practicas?'], ['Há quanto tempo você pratica?', 'How long have you been doing it?', '¿Hace cuánto tiempo lo practicas?'],
    ['Qual o tipo de academia que você frequenta?', 'What kind of gym do you go to?', '¿Qué tipo de gimnasio frecuentas?'], ['Qual horário você treina?', 'What time do you train?', '¿A qué hora entrenas?'],
    ['Com que frequência você treina?', 'How often do you train?', '¿Con qué frecuencia entrenas?'], ['Quanto tempo tem disponível para treinar?', 'How much time do you have to train?', '¿Cuánto tiempo tienes para entrenar?'],
    ['Qual musculatura tem maior enfoque em desenvolver agora?', 'Which muscle group do you most want to develop now?', '¿Qué musculatura quieres desarrollar más ahora?'], ['Qual seria o seu segundo maior enfoque?', 'What is your second main focus?', '¿Cuál sería tu segundo enfoque?'],
    ['Qual a sua divisão de treino atual?', 'What is your current training split?', '¿Cuál es tu división de entreno actual?'], ['Nessa divisão, quais exercícios e quantas séries de cada um?', 'In this split, which exercises and how many sets of each?', 'En esa división, ¿qué ejercicios y cuántas series de cada uno?'],
    ['Tem alguma limitação ou desconforto articular? Qual?', 'Do you have any joint limitation or discomfort? Which?', '¿Tienes alguna limitación o molestia articular? ¿Cuál?'], ['Já fez uso de esteroides anabolizantes? Quais e em que doses?', 'Have you used anabolic steroids? Which and what doses?', '¿Has usado esteroides anabólicos? ¿Cuáles y en qué dosis?'],
    ['Pratica algum outro esporte? Com que frequência e duração?', 'Do you play any other sport? How often and for how long?', '¿Practicas otro deporte? ¿Con qué frecuencia y duración?'],
    ['Aparelhos da sua academia (costas, peito, ombros, pernas) e o que sente falta', 'Equipment at your gym (back, chest, shoulders, legs) and what you miss', 'Equipos de tu gimnasio (espalda, pecho, hombros, piernas) y qué extrañas'],
    ['De 0 a 10, quão reparador é o seu sono?', 'From 0 to 10, how restful is your sleep?', 'De 0 a 10, ¿qué tan reparador es tu sueño?'], ['Quantas horas, em média, você dorme por noite?', 'On average, how many hours do you sleep per night?', '¿Cuántas horas, en promedio, duermes por noche?'],
    ['Alguma observação sobre o seu sono?', 'Any notes about your sleep?', '¿Alguna observación sobre tu sueño?'], ['Você fuma? Se sim, com que frequência?', 'Do you smoke? If so, how often?', '¿Fumas? Si es así, ¿con qué frecuencia?'],
    ['Consome bebidas alcoólicas? Com que frequência?', 'Do you drink alcohol? How often?', '¿Consumes bebidas alcohólicas? ¿Con qué frecuencia?'],
    ['Toma algum suplemento? Qual, como (horários e doses)?', 'Do you take any supplement? Which, how (times and doses)?', '¿Tomas algún suplemento? ¿Cuál, cómo (horarios y dosis)?'],
    ['Possui alguma alergia alimentar? Qual?', 'Do you have any food allergy? Which?', '¿Tienes alguna alergia alimentaria? ¿Cuál?'], ['Possui alguma intolerância alimentar? Qual?', 'Do you have any food intolerance? Which?', '¿Tienes alguna intolerancia alimentaria? ¿Cuál?'],
    ['Qual alimento você não gosta? (não entra no plano)', 'Which foods do you dislike? (they will not be in the plan)', '¿Qué alimento no te gusta? (no entra en el plan)'], ['Você come movido pela ansiedade com frequência? Explique', 'Do you often eat because of anxiety? Explain', '¿Comes frecuentemente por ansiedad? Explica'],
    ['Café da manhã: horário, o que come e onde', 'Breakfast: time, what you eat and where', 'Desayuno: horario, qué comes y dónde'], ['Lanche do meio da manhã: horário, o que come e onde', 'Mid-morning snack: time, what you eat and where', 'Merienda de media mañana: horario, qué comes y dónde'],
    ['Almoço: horário, o que come e onde', 'Lunch: time, what you eat and where', 'Almuerzo: horario, qué comes y dónde'], ['Refeição do meio da tarde: horário, o que come e onde', 'Mid-afternoon meal: time, what you eat and where', 'Comida de media tarde: horario, qué comes y dónde'],
    ['No final da tarde ou começo da noite você...', 'In the late afternoon or early evening you...', 'Al final de la tarde o comienzo de la noche tú...'], ['Jantar: horário, o que come e onde', 'Dinner: time, what you eat and where', 'Cena: horario, qué comes y dónde'],
    ['Ceia: horário, o que come e onde', 'Late snack: time, what you eat and where', 'Cena tardía: horario, qué comes y dónde'], ['Tem o hábito de pesar o que come? Tem balança de cozinha?', 'Do you weigh your food? Do you have a kitchen scale?', '¿Tienes el hábito de pesar lo que comes? ¿Tienes balanza de cocina?'],
    ['Usa algum medicamento contínuo? Qual e que dose?', 'Do you take any ongoing medication? Which and what dose?', '¿Usas algún medicamento continuo? ¿Cuál y qué dosis?'], ['Já passou por algum procedimento cirúrgico? Conte', 'Have you had any surgery? Tell us', '¿Has pasado por algún procedimiento quirúrgico? Cuéntanos'],
    ['Algum alimento, mesmo não "saudável", que gostaria muito na dieta?', 'Any food, even if not "healthy", you would really like in your diet?', '¿Algún alimento, aunque no sea "saludable", que te gustaría mucho en la dieta?'],
    ['Detalhe o seu objetivo: algum número em mente, físico que te inspira, ganho de massa ou perda de gordura?', 'Detail your goal: any number in mind, a physique that inspires you, muscle gain or fat loss?', 'Detalla tu objetivo: ¿algún número en mente, un físico que te inspire, ganar masa o perder grasa?'],
    ['Evite mandar áudios. Quando enviar, será considerado um assunto importante, e a resposta pode demorar mais.', 'Avoid sending voice messages. When you send one, it will be treated as important, and the reply may take longer.', 'Evita mandar audios. Cuando envíes uno, se considerará un tema importante y la respuesta puede demorar más.'],
    ['Quem ignorar as mensagens e não preencher os formulários de check-in não terá direito a renovação da consultoria.', 'Anyone who ignores messages and does not fill in the check-in forms will not be eligible for renewal.', 'Quien ignore los mensajes y no complete los formularios de check-in no tendrá derecho a renovar la asesoría.'],
    ['Atualizações e ajustes do protocolo têm prazo de até 72h úteis. Em dias úteis, você é respondido em até 24h.', 'Protocol updates and adjustments take up to 72 business hours. On business days, you get a reply within 24h.', 'Las actualizaciones y ajustes del protocolo tienen plazo de hasta 72 h hábiles. En días hábiles, recibes respuesta en hasta 24 h.'],
    ['Se a atualização do físico não for preenchida em até 15 dias após o envio, não será possível atualizar o protocolo.', 'If the physique update is not filled in within 15 days of being sent, the protocol cannot be updated.', 'Si la actualización del físico no se completa en hasta 15 días tras el envío, no será posible actualizar el protocolo.'],
    ['Estou ciente das regras da consultoria', 'I understand the coaching rules', 'Estoy al tanto de las reglas de la asesoría'],
    ['Nunca', 'Never', 'Nunca'], ['Raramente', 'Rarely', 'Raramente'], ['Ocasionalmente', 'Occasionally', 'Ocasionalmente'], ['Frequentemente', 'Frequently', 'Frecuentemente'],
    ['Dor de cabeça', 'Headache', 'Dolor de cabeza'], ['Insônia', 'Insomnia', 'Insomnio'], ['Dor de garganta', 'Sore throat', 'Dolor de garganta'], ['Aftas', 'Canker sores', 'Aftas'], ['Acne', 'Acne', 'Acné'],
    ['Perda de cabelo', 'Hair loss', 'Caída del cabello'], ['Suor excessivo', 'Excessive sweating', 'Sudoración excesiva'], ['Asma ou bronquite', 'Asthma or bronchitis', 'Asma o bronquitis'], ['Náuseas, vômito', 'Nausea, vomiting', 'Náuseas, vómitos'],
    ['Diarréia', 'Diarrhea', 'Diarrea'], ['Constipação', 'Constipation', 'Estreñimiento'], ['Azia', 'Heartburn', 'Acidez'], ['Dor muscular (não induzida por exercício)', 'Muscle pain (not caused by exercise)', 'Dolor muscular (no inducido por ejercicio)'],
    ['Dor articular (não induzida por exercício)', 'Joint pain (not caused by exercise)', 'Dolor articular (no inducido por ejercicio)'], ['Fadiga', 'Fatigue', 'Fatiga'], ['Hiperatividade', 'Hyperactivity', 'Hiperactividad'], ['Ansiedade', 'Anxiety', 'Ansiedad'],
    ['Depressão', 'Depression', 'Depresión'], ['Frequentemente doente', 'Frequently ill', 'Frecuentemente enfermo'],
    ['Rotina na segunda-feira', 'Routine on Monday', 'Rutina el lunes'], ['Rotina na terça-feira', 'Routine on Tuesday', 'Rutina el martes'], ['Rotina na quarta-feira', 'Routine on Wednesday', 'Rutina el miércoles'], ['Rotina na quinta-feira', 'Routine on Thursday', 'Rutina el jueves'],
    ['Rotina na sexta-feira', 'Routine on Friday', 'Rutina el viernes'], ['Rotina na sábado', 'Routine on Saturday', 'Rutina el sábado'], ['Rotina na domingo', 'Routine on Sunday', 'Rutina el domingo'],
    ['Anamnese concluída. Obrigado!', 'Health form completed. Thank you!', '¡Anamnesis completada. Gracias!'], ['Anamnese concluída', 'Health form completed', 'Anamnesis completada'],
    ['Se algo mudou (rotina, saúde, objetivo), atualize para o professor ajustar o seu plano.', 'If anything changed (routine, health, goal), update it so your coach can adjust your plan.', 'Si algo cambió (rutina, salud, objetivo), actualízalo para que el profesor ajuste tu plan.'],
    ['Atualizar minhas respostas', 'Update my answers', 'Actualizar mis respuestas'],
    ['Faltam campos obrigatórios (*): ', 'Required fields missing (*): ', 'Faltan campos obligatorios (*): '],
    ['Não foi possível salvar agora. Tente de novo.', 'Could not save right now. Please try again.', 'No se pudo guardar ahora. Inténtalo de nuevo.'],
    // ---------------- evolução ----------------
    ['Avaliações', 'Assessments', 'Evaluaciones'], ['Fotos', 'Photos', 'Fotos'], ['Metas', 'Goals', 'Metas'], ['Nova avaliação', 'New assessment', 'Nueva evaluación'], ['Nova meta', 'New goal', 'Nueva meta'],
    ['Histórico', 'History', 'Historial'], ['Excluir', 'Delete', 'Eliminar'], ['Peso', 'Weight', 'Peso'], ['Gordura', 'Body fat', 'Grasa'], ['% de gordura', '% body fat', '% de grasa'],
    ['Registre pelo menos duas avaliações para ver o gráfico.', 'Log at least two assessments to see the chart.', 'Registra al menos dos evaluaciones para ver el gráfico.'],
    ['Nenhuma avaliação registrada ainda.', 'No assessments logged yet.', 'Aún no hay evaluaciones registradas.'], ['Nenhuma foto enviada ainda.', 'No photos uploaded yet.', 'Aún no hay fotos enviadas.'],
    ['Nenhuma meta definida. Que tal começar com uma?', 'No goals set. How about starting with one?', 'Ninguna meta definida. ¿Qué tal empezar con una?'],
    ['Data', 'Date', 'Fecha'], ['Peso (kg)', 'Weight (kg)', 'Peso (kg)'], ['Gordura (%)', 'Body fat (%)', 'Grasa (%)'], ['Medidas (cm) — opcional', 'Measurements (cm) — optional', 'Medidas (cm) — opcional'],
    ['Cintura', 'Waist', 'Cintura'], ['Abdômen', 'Abdomen', 'Abdomen'], ['Quadril', 'Hips', 'Cadera'], ['Peitoral', 'Chest', 'Pecho'], ['Braço dir.', 'Right arm', 'Brazo der.'], ['Braço esq.', 'Left arm', 'Brazo izq.'],
    ['Coxa dir.', 'Right thigh', 'Muslo der.'], ['Coxa esq.', 'Left thigh', 'Muslo izq.'], ['Panturrilha', 'Calf', 'Pantorrilla'], ['Observações', 'Notes', 'Observaciones'], ['Salvar avaliação', 'Save assessment', 'Guardar evaluación'],
    ['enviada pelo aluno', 'sent by you', 'enviada por ti'], ['professor', 'coach', 'profesor'], ['Excluir esta avaliação?', 'Delete this assessment?', '¿Eliminar esta evaluación?'],
    ['Adicionar foto', 'Add photo', 'Agregar foto'], ['Posição', 'Pose', 'Posición'], ['Frente', 'Front', 'Frente'], ['Costas', 'Back', 'Espalda'], ['Lado', 'Side', 'Lado'], ['Livre', 'Free', 'Libre'],
    ['Tirar ou escolher foto', 'Take or choose a photo', 'Tomar o elegir foto'], ['Antes e depois', 'Before and after', 'Antes y después'], ['Todas as fotos', 'All photos', 'Todas las fotos'], ['Excluir foto', 'Delete photo', 'Eliminar foto'],
    ['Dica: celular na altura do tronco, boa iluminação, corpo todo à vista. As fotos ficam visíveis só para você e o professor.', 'Tip: phone at torso height, good lighting, full body in view. Photos are visible only to you and your coach.', 'Consejo: celular a la altura del torso, buena iluminación, cuerpo completo a la vista. Las fotos solo las ven tú y el profesor.'],
    ['Título', 'Title', 'Título'], ['Tipo', 'Type', 'Tipo'], ['Valor atual', 'Current value', 'Valor actual'], ['Valor da meta', 'Goal value', 'Valor de la meta'], ['Prazo', 'Deadline', 'Plazo'], ['Salvar meta', 'Save goal', 'Guardar meta'],
    ['Outra meta (marco manual)', 'Other goal (manual milestone)', 'Otra meta (hito manual)'], ['Concluída', 'Completed', 'Completada'], ['concluída', 'completed', 'completada'], ['Reabrir', 'Reopen', 'Reabrir'],
    ['Dê um título à meta', 'Give the goal a title', 'Ponle un título a la meta'], ['Informe o valor da meta', 'Enter the goal value', 'Indica el valor de la meta'], ['Preencha pelo menos um valor', 'Fill in at least one value', 'Completa al menos un valor'],
    ['Ex.: Chegar a 78 kg', 'E.g.: Reach 78 kg', 'Ej.: Llegar a 78 kg'], ['Excluir esta meta?', 'Delete this goal?', '¿Eliminar esta meta?'], ['Excluir esta foto?', 'Delete this photo?', '¿Eliminar esta foto?'],
    ['Avaliação salva', 'Assessment saved', 'Evaluación guardada'], ['Meta salva', 'Goal saved', 'Meta guardada'], ['Foto enviada', 'Photo uploaded', 'Foto enviada'], ['Enviando foto...', 'Uploading photo...', 'Enviando foto...'],
    ['Não foi possível enviar a foto', 'Could not upload the photo', 'No se pudo enviar la foto'],
    // ---------------- chat, perfil, avisos ----------------
    ['Meta do dia cumprida', 'Daily goal achieved', 'Meta del día cumplida'],
    ['Boa! Volte amanhã para começar sua sequência.', 'Nice! Come back tomorrow to start your streak.', '¡Bien! Vuelve mañana para empezar tu racha.'],
    ['Digite o código', 'Enter the code', 'Escribe el código'],
    ['Missão do dia', 'Daily mission', 'Misión del día'], ['Completar missão', 'Complete mission', 'Completar misión'],
    ['Mensagem...', 'Message...', 'Mensaje...'], ['Grupo L Body', 'L Body group', 'Grupo L Body'], ['Nenhuma mensagem ainda. Seja o primeiro.', 'No messages yet. Be the first.', 'Aún no hay mensajes. Sé el primero.'],
    ['apagar', 'delete', 'borrar'], ['agora mesmo', 'just now', 'ahora mismo'], ['Ver todos os níveis', 'See all levels', 'Ver todos los niveles'],
  ].forEach(r => add(r[0], r[1], r[2]));

  // ---------------- padrões com números, datas e nomes ----------------
  const EN_D = { Seg: 'Mon', Ter: 'Tue', Qua: 'Wed', Qui: 'Thu', Sex: 'Fri', 'Sáb': 'Sat', Dom: 'Sun' };
  const ES_D = { Seg: 'Lun', Ter: 'Mar', Qua: 'Mié', Qui: 'Jue', Sex: 'Vie', 'Sáb': 'Sáb', Dom: 'Dom' };
  const MES = { Janeiro: ['January', 'Enero'], Fevereiro: ['February', 'Febrero'], 'Março': ['March', 'Marzo'], Abril: ['April', 'Abril'], Maio: ['May', 'Mayo'], Junho: ['June', 'Junio'], Julho: ['July', 'Julio'], Agosto: ['August', 'Agosto'], Setembro: ['September', 'Septiembre'], Outubro: ['October', 'Octubre'], Novembro: ['November', 'Noviembre'], Dezembro: ['December', 'Diciembre'] };
  const DIAL = { segunda: ['Monday', 'lunes'], 'terça': ['Tuesday', 'martes'], quarta: ['Wednesday', 'miércoles'], quinta: ['Thursday', 'jueves'], sexta: ['Friday', 'viernes'], 'sábado': ['Saturday', 'sábado'], domingo: ['Sunday', 'domingo'] };
  const pl = (n, en1, enN, es1, esN) => (idx() === 0 ? (n === 1 ? en1 : enN) : (n === 1 ? es1 : esN));
  const dayWords = s => s.replace(/\b(Seg|Ter|Qua|Qui|Sex|Sáb|Dom)\b/g, m => (idx() === 0 ? EN_D : ES_D)[m]);
  const RULES = [
    [/^A troca do seu treino estava marcada para (\S+)\. Fale com o professor\.$/, m => (idx() === 0 ? `Your workout change was scheduled for ${m[1]}. Talk to your coach.` : `El cambio de tu entrenamiento estaba programado para el ${m[1]}. Habla con tu entrenador.`)],
    [/^Etapa (\d+) de (\d+)$/, m => (idx() === 0 ? `Step ${m[1]} of ${m[2]}` : `Paso ${m[1]} de ${m[2]}`)],
    [/^Faltam (\d+) perguntas? obrigatórias? \(\*\)$/, m => (idx() === 0 ? `${m[1]} required question${+m[1] > 1 ? 's' : ''} missing (*)` : `Faltan ${m[1]} pregunta${+m[1] > 1 ? 's' : ''} obligatoria${+m[1] > 1 ? 's' : ''} (*)`)],
    [/^A atualização do seu físico estava marcada para (\S+)\. Fale com o professor\.$/, m => (idx() === 0 ? `Your physique update was scheduled for ${m[1]}. Talk to your coach.` : `La actualización de tu físico estaba programada para el ${m[1]}. Habla con tu entrenador.`)],
    [/^A atualização do seu físico estava marcada para (\S+)\. Toque aqui para responder o formulário e enviar as fotos\.$/, m => (idx() === 0 ? `Your physique update was scheduled for ${m[1]}. Tap here to answer the form and send your photos.` : `La actualización de tu físico estaba programada para el ${m[1]}. Toca aquí para responder el formulario y enviar tus fotos.`)],
    [/^Erro ao salvar:? ?(.*)$/, m => (idx() === 0 ? 'Could not save: ' : 'No se pudo guardar: ') + m[1]],
    [/^Erro ao enviar:? ?(.*)$/, m => (idx() === 0 ? 'Could not send: ' : 'No se pudo enviar: ') + m[1]],
    [/^📩 Mensagem do Professor:\s*([\s\S]*)$/, m => (idx() === 0 ? '📩 Message from your coach:\n\n' : '📩 Mensaje de tu entrenador:\n\n') + m[1]],
    [/^concluiu a missão: (.+) ⚡$/, m => (idx() === 0 ? 'completed the mission: ' : 'completó la misión: ') + (translate(m[1]) || m[1]) + ' ⚡'],
    [/^desbloqueou a conquista: (.+) 🎖️$/, m => (idx() === 0 ? 'unlocked the achievement: ' : 'desbloqueó el logro: ') + (translate(m[1]) || m[1]) + ' 🎖️'],
    [/^subiu para o nível (.+)! 🏆$/, m => (idx() === 0 ? 'reached level ' : 'subió al nivel ') + m[1] + '! 🏆'],
    [/^\+(\d+) pontos$/, m => `+${m[1]} ${idx() === 0 ? 'points' : 'puntos'}`],
    [/^Proteja sua sequência de (\d+) dias?$/, m => (idx() === 0 ? `Protect your ${m[1]}-day streak` : `Protege tu racha de ${m[1]} ${+m[1] === 1 ? 'día' : 'días'}`)],
    [/^Sequência de (\d+) dias? garantida\. Amanhã tem mais\.$/, m => (idx() === 0 ? `${m[1]}-day streak secured. More tomorrow.` : `Racha de ${m[1]} ${+m[1] === 1 ? 'día' : 'días'} asegurada. Mañana hay más.`)],
    [/^Nível (\d+)$/, m => (idx() === 0 ? `Level ${m[1]}` : `Nivel ${m[1]}`)],
    [/^(\d+) refeições$/, m => (idx() === 0 ? `${m[1]} meals` : `${m[1]} comidas`)],
    [/^(\d+) dias?$/, m => (idx() === 0 ? `${m[1]} ${+m[1] === 1 ? 'day' : 'days'}` : `${m[1]} ${+m[1] === 1 ? 'día' : 'días'}`)],
    [/^Plano vence em (\d+) dias?$/, m => (idx() === 0 ? `Plan expires in ${m[1]} ${+m[1] === 1 ? 'day' : 'days'}` : `El plan vence en ${m[1]} ${+m[1] === 1 ? 'día' : 'días'}`)],
    [/^Treino vence em (\d+) dias?$/, m => (idx() === 0 ? `Workout expires in ${m[1]} ${+m[1] === 1 ? 'day' : 'days'}` : `El entreno vence en ${m[1]} ${+m[1] === 1 ? 'día' : 'días'}`)],
    [/^Seu plano (venceu|vence) em (.+)\. Fale com o professor para renovar\.$/, m => (idx() === 0 ? `Your plan ${m[1] === 'venceu' ? 'expired' : 'expires'} on ${m[2]}. Talk to your coach to renew.` : `Tu plan ${m[1] === 'venceu' ? 'venció' : 'vence'} el ${m[2]}. Habla con el profesor para renovar.`)],
    [/^Seu plano vence hoje \((.+)\)\. Fale com o professor para renovar\.$/, m => (idx() === 0 ? `Your plan expires today (${m[1]}). Talk to your coach to renew.` : `Tu plan vence hoy (${m[1]}). Habla con el profesor para renovar.`)],
    [/^Seu plano vence em (.+)\. Combine a renovação com o professor\.$/, m => (idx() === 0 ? `Your plan expires on ${m[1]}. Arrange the renewal with your coach.` : `Tu plan vence el ${m[1]}. Acuerda la renovación con el profesor.`)],
    [/^Seu treino (.+) (venceu|vence) em (.+)\. (Fale com o professor para renovar|Combine a renovação com o professor)\.$/, m => (idx() === 0 ? `Your workout ${m[1]} ${m[2] === 'venceu' ? 'expired' : 'expires'} on ${m[3]}. ${m[4].startsWith('Fale') ? 'Talk to your coach to renew' : 'Arrange the renewal with your coach'}.` : `Tu entreno ${m[1]} ${m[2] === 'venceu' ? 'venció' : 'vence'} el ${m[3]}. ${m[4].startsWith('Fale') ? 'Habla con el profesor para renovar' : 'Acuerda la renovación con el profesor'}.`)],
    [/^A rotina (.*) (venceu|vence) em (.+)\.$/, m => (idx() === 0 ? `The routine ${m[1]} ${m[2] === 'venceu' ? 'expired' : 'expires'} on ${m[3]}.` : `La rutina ${m[1]} ${m[2] === 'venceu' ? 'venció' : 'vence'} el ${m[3]}.`)],
    [/^Plano vence em (\d+) (dia|dias)$/, null],
    [/^Compromisso hoje · (.*)$/, m => (idx() === 0 ? `Appointment today · ${m[1]}` : `Compromiso hoy · ${m[1]}`)],
    [/^(.*) às (\d{2}:\d{2})(.*)$/, m => `${dayWords(m[1]).replace('Hoje', idx() === 0 ? 'Today' : 'Hoy').replace('Amanhã', idx() === 0 ? 'Tomorrow' : 'Mañana')} ${idx() === 0 ? 'at' : 'a las'} ${m[2]}${m[3]}`],
    [/^(Seg|Ter|Qua|Qui|Sex|Sáb|Dom), (\d{2}\/\d{2})$/, m => `${dayWords(m[1])}, ${m[2]}`],
    [/^((?:Seg|Ter|Qua|Qui|Sex|Sáb|Dom)(?:, | e )?)+$/, m => dayWords(m[0]).replace(/ e /g, idx() === 0 ? ' and ' : ' y ')],
    [/^(\d+) min$/, m => `${m[1]} min`],
    [/^Série combinada · (\d+) exercícios$/, m => (idx() === 0 ? `Combined set · ${m[1]} exercises` : `Serie combinada · ${m[1]} ejercicios`)],
    [/^Intervalo: (\d+)s$/, m => `${idx() === 0 ? 'Rest' : 'Descanso'}: ${m[1]}s`],
    [/^Séries: (.+)$/, m => `${idx() === 0 ? 'Sets' : 'Series'}: ${m[1]}`],
    [/^Carga: (.+)$/, m => `${idx() === 0 ? 'Load' : 'Carga'}: ${m[1]}`],
    [/^Executado (\d+) vezes?, última execução em (.+)$/, m => (idx() === 0 ? `Done ${m[1]} ${+m[1] === 1 ? 'time' : 'times'}, last on ${m[2]}` : `Realizado ${m[1]} ${+m[1] === 1 ? 'vez' : 'veces'}, última vez el ${m[2]}`)],
    [/^Semana de (.+) a (.+)\. (Você já enviou — pode atualizar se quiser\.|Conte ao professor como foi\.)$/, m => (idx() === 0 ? `Week of ${m[1]} to ${m[2]}. ${m[3].startsWith('Você') ? 'You already sent it — you can update it if you like.' : 'Tell your coach how it went.'}` : `Semana del ${m[1]} al ${m[2]}. ${m[3].startsWith('Você') ? 'Ya lo enviaste — puedes actualizarlo si quieres.' : 'Cuéntale al profesor cómo fue.'}`)],
    [/^Etapa (\d+) de (\d+) · (.+)$/, m => (idx() === 0 ? `Step ${m[1]} of ${m[2]}` : `Paso ${m[1]} de ${m[2]}`) + ' · ' + (D[m[3]] ? D[m[3]][idx()] : m[3])],
    [/^Atualizado em (.+) · (\d+) KB$/, m => (idx() === 0 ? `Updated on ${m[1]} · ${m[2]} KB` : `Actualizado el ${m[1]} · ${m[2]} KB`)],
    [/^Atualizada em (.+)$/, m => (idx() === 0 ? `Updated on ${m[1]}` : `Actualizada el ${m[1]}`)],
    [/^Peso · ([+-]?[\d,]+) kg desde o início$/, m => (idx() === 0 ? `Weight · ${m[1]} kg since the start` : `Peso · ${m[1]} kg desde el inicio`)],
    [/^% de gordura · ([+-]?[\d,]+) pontos$/, m => (idx() === 0 ? `% body fat · ${m[1]} points` : `% de grasa · ${m[1]} puntos`)],
    [/^Atual ([\d,]+) · meta ([\d,]+) · faltam ([\d,]+)(.*)$/, m => (idx() === 0 ? `Current ${m[1]} · goal ${m[2]} · ${m[3]} to go` : `Actual ${m[1]} · meta ${m[2]} · faltan ${m[3]}`) + (m[4] ? rewriteDays(m[4]) : '')],
    [/^Faltam (\d+) dias$/, m => (idx() === 0 ? `${m[1]} days left` : `Faltan ${m[1]} días`)],
    [/^(.*)faltam (\d+) dias(?: \((.+)\))?$/, m => (idx() === 0 ? `${m[2]} days left${m[3] ? ' (' + m[3] + ')' : ''}` : `faltan ${m[2]} días${m[3] ? ' (' + m[3] + ')' : ''}`)],
    [/^Meta ([\d,]+)$/, m => (idx() === 0 ? `Goal ${m[1]}` : `Meta ${m[1]}`)],
    [/^Semana (\d{2}\/\d{2}) a (\d{2}\/\d{2})$/, m => (idx() === 0 ? `Week ${m[1]} to ${m[2]}` : `Semana ${m[1]} al ${m[2]}`)],
    [/^(Combatente|Iniciante|Determinado|Guerreiro|Veloz|Resistente)( · .*)?$/, null],
    [/^(\d+) dias? seq\.$/, null],
    [/^Erro ao (salvar|enviar): (.*)$/, m => (idx() === 0 ? `Error ${m[1] === 'salvar' ? 'saving' : 'sending'}: ${m[2]}` : `Error al ${m[1] === 'salvar' ? 'guardar' : 'enviar'}: ${m[2]}`)],
    [/^Rotina na (.+)$/, m => { const w = Object.keys(DIAL).find(k => m[1].startsWith(k)); return w ? (idx() === 0 ? 'Routine on ' : 'Rutina el ') + DIAL[w][idx()] : null; }],
    [/^Qual horário você realiza (?:seu|sua|o) (.+?)\?.*$/, null],
  ];
  function rewriteDays(s) { return s.replace(/faltam (\d+) dias(?: \((.+)\))?/, (a, n, d) => (idx() === 0 ? `${n} days left` : `faltan ${n} días`) + (d ? ` (${d})` : '')).replace(/^ · /, ' · '); }

  // ---------------- tradução de um texto ----------------
  function translate(raw) {
    const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/); const lead = m[1], core = m[2], trail = m[3];
    if (!core) return null;
    let star = ''; let body = core;
    if (/ \*$/.test(body)) { star = ' *'; body = body.slice(0, -2); }
    let out = null;
    if (D[body]) out = D[body][idx()];
    else {
      for (const [re, fn] of RULES) { if (!fn) continue; const r = body.match(re); if (r) { const v = fn(r); if (v) { out = v; break; } } }
    }
    if (out == null) { // texto com emoji/símbolo na frente (ex.: "🔔 Ativar avisos"): traduz só a parte em letras
      const mm = body.match(/^([^A-Za-zÀ-ÿ]+)([A-Za-zÀ-ÿ][\s\S]*)$/);
      if (mm && mm[2] !== body) { const inner = translate(mm[2]); if (inner != null) out = mm[1] + inner.replace(/^\s+/, ''); }
    }
    return out == null ? null : lead + out + star + trail;
  }

  // ---------------- varredura do DOM ----------------
  const TEXT = new WeakMap(); const ATTR = ['placeholder', 'title', 'aria-label', 'alt'];
  function textNode(n) {
    const rec = TEXT.get(n); let pt = n.nodeValue;
    if (rec && n.nodeValue === rec.out) pt = rec.pt;
    if (L() === 'pt') { if (rec && n.nodeValue !== rec.pt) { n.nodeValue = rec.pt; } TEXT.delete(n); return; }
    const out = translate(pt);
    if (out == null) { TEXT.delete(n); return; }
    if (n.nodeValue !== out) n.nodeValue = out;
    TEXT.set(n, { pt, out });
  }
  function attrs(el) {
    ATTR.forEach(a => {
      const v = el.getAttribute && el.getAttribute(a); if (!v) return;
      const key = '__lb_' + a; const rec = el[key]; let pt = v; if (rec && v === rec.out) pt = rec.pt;
      if (L() === 'pt') { if (rec && v !== rec.pt) el.setAttribute(a, rec.pt); el[key] = null; return; }
      const out = translate(pt); if (out == null) { el[key] = null; return; }
      if (v !== out) el.setAttribute(a, out); el[key] = { pt, out };
    });
  }
  function scan(root) {
    if (!root) return;
    const skip = el => el && el.closest && el.closest('#screen-admin,script,style,[data-no-i18n]');
    if (root.nodeType === 3) { if (!skip(root.parentElement)) textNode(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!skip(n.parentElement)) textNode(n); }
    attrs(root); root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(e => { if (!skip(e)) attrs(e); });
  }
  let busy = false, queued = false;
  function run() { if (busy) { queued = true; return; } busy = true; try { scan(document.body); } finally { busy = false; } if (queued) { queued = false; setTimeout(run, 0); } }
  const mo = new MutationObserver(muts => {
    if (busy) return; busy = true;
    try { muts.forEach(m => { if (m.type === 'characterData') scan(m.target); else if (m.type === 'attributes') { if (m.target.nodeType === 1) attrs(m.target); } else m.addedNodes.forEach(scan); }); } finally { busy = false; }
  });
  function start() { mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR }); run(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  // quando troca o idioma
  const wrap = () => { if (typeof setLang === 'function' && !setLang.__lb) { const o = setLang; const w = function (l) { o(l); setTimeout(run, 30); setTimeout(run, 400); }; w.__lb = 1; window.setLang = w; } };
  wrap(); window.addEventListener('load', wrap);
  // janelas do navegador (alert, confirm, prompt) também passam pelo dicionário
  ['alert', 'confirm', 'prompt'].forEach(fn => {
    const o = window[fn]; if (!o || o.__lb) return;
    const w = function (msg, ...rest) { let m = msg; try { if (L() !== 'pt' && typeof msg === 'string') { const t2 = translate(msg); if (t2 != null) m = t2; } } catch (e) {} return o.call(window, m, ...rest); };
    w.__lb = 1; window[fn] = w;
  });
  window.LBI18N = { run, translate, D, miss: () => { const out = new Set(); const w = document.createTreeWalker(document.getElementById('screen-app') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t && /[À-ú]|\b(você|seu|sua|para|com|que|não|dias?|treino|hoje)\b/i.test(t) && !TEXT.get(n)) out.add(t); } return [...out]; } };
})();
