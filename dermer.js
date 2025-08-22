document.addEventListener("DOMContentLoaded", function() {
    const uploadInput = document.getElementById('upload-input');
    const uploadArea = document.getElementById('upload-area');
    const imagePreview = document.getElementById('image-preview');
    const analyzeButton = document.getElementById('analyze-button');
    const resultadoDemo = document.getElementById('resultado-demo');
    const diagnosticoP = document.getElementById('diagnostico-p');
    const uploadText = document.getElementById('upload-text');

    // Manejar el cambio de archivo
    uploadInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imagePreview.style.backgroundImage = `url(${e.target.result})`;
                imagePreview.style.display = 'block';
                uploadArea.style.display = 'none';
                resultadoDemo.style.display = 'none';
                diagnosticoP.textContent = 'Esperando análisis...';
                analyzeButton.disabled = false;
            };
            reader.readAsDataURL(file);
        }
    });

    // Simular el diagnóstico
    window.simularDiagnostico = function() {
        if (!uploadInput.files[0]) {
            alert("Por favor, sube una imagen primero.");
            return;
        }

        analyzeButton.textContent = 'Analizando...';
        analyzeButton.disabled = true;
        resultadoDemo.style.display = 'block';
        diagnosticoP.innerHTML = '🩺 Analizando la imagen. Esto puede tardar unos segundos...';

        // Simular un retraso en la respuesta del "modelo IA"
        setTimeout(() => {
            const diagnosticos = [
                {
                    condicion: "Melanoma (Probabilidad alta)",
                    descripcion: "Lesión pigmentada con bordes irregulares y asimetría. Se recomienda una biopsia urgente y consulta con un especialista en oncología.",
                    recomendacion: "Derivación inmediata a un especialista en oncología y dermatología."
                },
                {
                    condicion: "Psoriasis (Severidad moderada)",
                    descripcion: "Placas escamosas y enrojecidas, típicas en codos y rodillas. La severidad parece ser moderada.",
                    recomendacion: "Aplicación de cremas tópicas y seguimiento con un dermatólogo para considerar fototerapia o tratamientos sistémicos."
                },
                {
                    condicion: "Dermatitis Atópica (Leve)",
                    descripcion: "Erupción cutánea con picazón y enrojecimiento, común en pliegues. El patrón observado sugiere una dermatitis atópica leve.",
                    recomendacion: "Hidratación frecuente de la piel, evitar irritantes y considerar el uso de cremas de cortisona de baja potencia bajo supervisión médica."
                },
                {
                    condicion: "Acné Inflamatorio (Grado 3)",
                    descripcion: "Presencia de pústulas y nódulos dolorosos en la región facial. El patrón es consistente con acné inflamatorio de grado 3.",
                    recomendacion: "Tratamiento con retinoides tópicos o sistémicos. Es fundamental un seguimiento con un dermatólogo."
                },
                {
                    condicion: "Vitiligo",
                    descripcion: "Áreas de piel sin pigmento bien definidas, principalmente en el rostro y las manos. Se descartan otras causas de despigmentación.",
                    recomendacion: "Diagnóstico clínico con luz de Wood y tratamiento de repigmentación con fototerapia. Control solar estricto."
                }
            ];
            const diagnostico = diagnosticos[Math.floor(Math.random() * diagnosticos.length)];

            diagnosticoP.innerHTML = `
                <p><strong>Condición simulada:</strong> ${diagnostico.condicion}</p>
                <p><strong>Descripción:</strong> ${diagnostico.descripcion}</p>
                <p><strong>Recomendación:</strong> ${diagnostico.recomendacion}</p>
            `;
            analyzeButton.textContent = 'Analizar con Dermer IA';
            analyzeButton.disabled = false;
        }, 3000); // 3 segundos de retraso para el efecto de carga
    };
});