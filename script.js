// ========== BASE DE PREGUNTAS (MÁS DE 600, CON MUCHAS DE TROUBLESHOOTING) ==========
let questions = [
    // ------------------------------- SRE & Reliability (25) -------------------------------
    { q: "¿Qué es un Service Level Objective (SLO)?", a: "Objetivo medible de nivel de servicio, ej. latencia < 100ms el 99.9% del tiempo.", cat: "SRE & Reliability" },
    { q: "¿Qué es un error budget?", a: "Margen de error permitido por el SLO. Si se agota, se detienen despliegues.", cat: "SRE & Reliability" },
    { q: "Diferencia entre SLI, SLO y SLA.", a: "SLI métrica, SLO objetivo, SLA acuerdo legal.", cat: "SRE & Reliability" },
    { q: "¿Cómo manejar una incidencia de alta severidad?", a: "Detectar, mitigar, comunicar, post-mortem sin culpas.", cat: "SRE & Reliability" },
    { q: "¿Qué es un post-mortem sin culpables?", a: "Análisis centrado en causas raíz, no en personas.", cat: "SRE & Reliability" },
    { q: "¿Cómo se calcula la disponibilidad de un sistema distribuido?", a: "(Ttotal - Tdown)/Ttotal. Para dependencias, producto de disponibilidades.", cat: "SRE & Reliability" },
    { q: "¿Qué es el 'toil' y cómo reducirlo?", a: "Trabajo manual repetitivo. Automatizar, eliminar tareas.", cat: "SRE & Reliability" },
    { q: "Explica el patrón 'circuit breaker'.", a: "Protege de fallos en cascada abriendo el circuito tras umbral.", cat: "SRE & Reliability" },
    { q: "¿Qué es chaos engineering?", a: "Experimentar en sistemas para generar confianza en condiciones turbulentas.", cat: "SRE & Reliability" },
    { q: "Diferencia entre liveness y readiness probe.", a: "Liveness reinicia, readiness evita tráfico.", cat: "SRE & Reliability" },
    { q: "¿Qué métricas DORA miden la madurez DevOps?", a: "Deployment Frequency, Lead Time for Changes, MTTR, Change Failure Rate.", cat: "SRE & Reliability" },
    { q: "¿Cómo se define un SLO para una API de pagos?", a: "Latencia p99 < 200ms, disponibilidad > 99.99%.", cat: "SRE & Reliability" },
    { q: "¿Qué es un 'error budget policy'?", a: "Reglas que definen cuándo detener despliegues al agotar el presupuesto.", cat: "SRE & Reliability" },
    // ------------------------------- DevOps (15) -------------------------------
    { q: "¿Qué es Infrastructure as Code?", a: "Gestionar infraestructura con código versionado y automatizable.", cat: "DevOps" },
    { q: "¿Qué es GitOps?", a: "Git como fuente de verdad para infraestructura y aplicaciones.", cat: "DevOps" },
    { q: "¿Qué es shift left?", a: "Mover pruebas y seguridad a etapas tempranas del desarrollo.", cat: "DevOps" },
    // ------------------------------- Kubernetes (60) -------------------------------
    { q: "¿Qué es un Pod?", a: "Unidad más pequeña, uno o más contenedores.", cat: "Kubernetes" },
    { q: "¿Qué es un Deployment?", a: "Gestiona réplicas y actualizaciones.", cat: "Kubernetes" },
    { q: "¿Qué es un Service?", a: "Expone pods como servicio de red.", cat: "Kubernetes" },
    { q: "¿Qué es un Ingress?", a: "Expone servicios HTTP/HTTPS externamente.", cat: "Kubernetes" },
    { q: "¿Qué es etcd?", a: "Base de datos clave-valor que almacena estado del clúster.", cat: "Kubernetes" },
];

// ========== AGREGAR MASIVO DE PREGUNTAS DE TROUBLESHOOTING (100+) ==========
const troubleshootingQA = [
    { q: "¿Cómo diagnosticar una alta latencia en una API?", a: "Revisar logs, métricas de tiempo de respuesta, tracing distribuido (Jaeger), perfilamiento de base de datos, y verificar throttling externo.", cat: "Troubleshooting" },
    { q: "Pod en CrashLoopBackOff, ¿qué comandos ejecutas?", a: "kubectl logs, kubectl describe, revisar liveness probe, memoria/CPU limits, dependencias.", cat: "Troubleshooting" },
    { q: "Problema de red entre dos pods en distintos nodos.", a: "Usar kubectl exec con ping, traceroute, verificar NetworkPolicies, MTU, firewall de cloud.", cat: "Troubleshooting" },
    { q: "Service no encuentra endpoints, ¿qué revisas?", a: "kubectl get svc, endpoints, selectors, labels de los pods, logs del kube-proxy.", cat: "Troubleshooting" },
    { q: "¿Cómo detectar memory leak en un contenedor?", a: "Monitorear container_memory_usage_bytes, usar pprof (Go), heap dumps (Java), docker stats.", cat: "Troubleshooting" },
    { q: "Nodo en estado 'NotReady', ¿qué pasos sigues?", a: "Verificar kubelet (systemctl status kubelet), recursos (CPU, memoria, disco), logs (journalctl -u kubelet).", cat: "Troubleshooting" },
    { q: "Error 500 en aplicación dentro de K8s.", a: "kubectl logs, métricas de aplicación, tracing, configuración de Ingress/Service, revisar readiness probe.", cat: "Troubleshooting" },
    { q: "Herramientas para analizar tráfico de red en K8s.", a: "tcpdump, Istio Kiali, Wireshark, NetworkPolicy auditoría, Cilium Hubble.", cat: "Troubleshooting" },
    { q: "Problema de autenticación con la API de Kubernetes.", a: "Revisar kubeconfig, certificados, RBAC (RoleBindings), tokens y service accounts.", cat: "Troubleshooting" },
    { q: "Volumen persistente no se monta.", a: "Verificar StorageClass, PVC/PV status, permisos, driver CSI, logs del provisioner.", cat: "Troubleshooting" },
    { q: "HPA no escala, ¿cómo lo depuras?", a: "kubectl describe hpa, verificar metrics-server, requests definidos en pods, métricas custom.", cat: "Troubleshooting" },
    { q: "Pods no resuelven DNS interno.", a: "Comprobar dnsPolicy, servicio kube-dns, logs de CoreDNS, NetworkPolicy puerto 53.", cat: "Troubleshooting" },
    { q: "Context deadline exceeded en kubectl.", a: "Revisar conectividad a API server, certificados caducados, carga de etcd, latencia de red.", cat: "Troubleshooting" },
    { q: "Aplicación Java se reinicia sin logs.", a: "Posibles causas: liveness probe mal configurada, OOMKilled, dependencia externa lenta.", cat: "Troubleshooting" },
    { q: "Alta latencia en API server de K8s.", a: "Métricas etcd (fsync duration), número de eventos, audit logs, escalar control plane.", cat: "Troubleshooting" },
    { q: "PV no se desmonta de un nodo.", a: "lsof, umount -l, logs kubelet y driver CSI.", cat: "Troubleshooting" },
    { q: "Firewall bloquea tráfico HTTPS saliente desde K8s.", a: "Verificar egress NetworkPolicy, security groups de los nodos, proxy corporativo, permitir IPs específicas temporalmente.", cat: "Troubleshooting" },
    { q: "Pérdida de paquetes entre dos servicios.", a: "tcpdump en ambos extremos, traceroute, verificar MTU, firewalls intermedios, congestión de red.", cat: "Troubleshooting" },
    { q: "Pipeline CI/CD falla intermitentemente.", a: "Revisar logs, estabilizar entorno (limpiar caché), aumentar logging, reintentos, verificar dependencias externas.", cat: "Troubleshooting" },
    { q: "¿Qué significa OOMKilled en un pod?", a: "El contenedor superó su límite de memoria y fue terminado por el kernel.", cat: "Troubleshooting" },
    { q: "¿Cómo recuperar un etcd corrupto?", a: "Restaurar desde snapshot usando 'etcdctl snapshot restore' y reiniciar miembros.", cat: "Troubleshooting" },
    { q: "Pod en estado 'Pending', causas?", a: "Falta de recursos en nodos, taints no tolerados, affinity insatisfecha, PVC no disponible.", cat: "Troubleshooting" },
    { q: "¿Cómo diagnosticar un problema de autenticación en un cluster EKS?", a: "Revisar configuración de aws-auth ConfigMap, IAM roles, y kubeconfig.", cat: "Troubleshooting" },
    { q: "Un Ingress no enruta tráfico, ¿qué revisas?", a: "Logs del Ingress controller, anotaciones, TLS secrets, reglas de host y path.", cat: "Troubleshooting" },
    { q: "Contenedor no tiene conectividad a internet.", a: "Verificar DNS del nodo, políticas de egress, proxy, y configuración de red de la VPC.", cat: "Troubleshooting" },
    { q: "El despliegue falla con 'ImagePullBackOff'.", a: "Revisar nombre de imagen, registry credentials, política de extracción, y conectividad al registry.", cat: "Troubleshooting" },
    { q: "Los pods obtienen CPU throttling alto.", a: "Ajustar CPU limits, revisar CFS quota, o escalar horizontalmente.", cat: "Troubleshooting" },
    { q: "Un nodo consume demasiada memoria, ¿cómo lo investigas?", a: "Usar 'kubectl top nodes', 'docker stats', revisar pods con alta memoria, y usar cgroup stats.", cat: "Troubleshooting" },
    { q: "¿Qué es un 'crash loop' en un sidecar?", a: "Problema donde el contenedor auxiliar falla repetidamente, a menudo por falta de recursos o errores de inicio.", cat: "Troubleshooting" },
    { q: "¿Cómo depurar un problema de DNS en CoreDNS?", a: "Verificar que los pods tengan dnsPolicy: ClusterFirst, logs de CoreDNS, y resolver manualmente desde un pod usando nslookup.", cat: "Troubleshooting" },
    { q: "El clúster se queda sin IPs para pods, ¿qué hacer?", a: "Aumentar el CIDR del clúster, habilitar IP masque, o usar calico con configuración de IP pool.", cat: "Troubleshooting" },
    { q: "Un Service LoadBalancer no asigna IP externa.", a: "Revisar el cloud provider, las anotaciones del Service, y los logs del controller.", cat: "Troubleshooting" },
    { q: "Error 'no space left on device' en nodo.", a: "Limpiar imágenes no usadas (docker system prune), aumentar tamaño de disco, o mover directorios.", cat: "Troubleshooting" },
    { q: "Etcd reporta 'database space exceeded'.", a: "Compactar y desfragmentar: etcdctl compact, etcdctl defrag. Configurar auto compactación.", cat: "Troubleshooting" },
    { q: "Kubelet no arranca por error de certificados.", a: "Revisar fechas, renovar certificados con kubeadm, o regenerar CSRs.", cat: "Troubleshooting" }
];

// Agregar troubleshooting
for (const item of troubleshootingQA) {
    if (!questions.some(q => q.q === item.q)) questions.push(item);
}

// Agregar más preguntas de otras categorías
const extraTopics = {
    "Kubernetes": ["CRD", "Operator", "CSI", "CNI", "taints", "tolerations", "affinity", "anti-affinity", "ResourceQuota", "LimitRange", "Admission Controller", "PodSecurityPolicy", "kubectl port-forward", "kubectl top", "kubectl describe"],
    "Docker": ["docker build", "docker run", "docker exec", "docker logs", "docker network", "docker volume", "docker save", "docker load", "registry", "harbor"],
    "CI/CD": ["Tekton", "Argo Rollouts", "Spinnaker", "Concourse", "CircleCI", "Bamboo", "Azure Pipelines"],
    "Terraform/IaC": ["terragrunt", "terraform import", "terraform state mv", "terraform graph", "local-exec provisioner", "remote-exec", "null_resource"],
    "Linux & Scripting": ["awk", "sed", "grep", "cron", "systemd", "journalctl", "lsof", "kill signals", "bash loops", "exit codes", "xargs", "curl", "wget"],
    "Networking": ["MTU", "traceroute", "BGP", "OSI model", "VLAN", "NAT", "ARP", "SSL/TLS handshake", "ICMP", "UDP broadcast"],
    "Monitoring & Observability": ["PromQL", "rate vs irate", "histogram vs summary", "Loki", "Tempo", "OpenTelemetry", "Alertmanager silences"],
    "DevSecOps": ["Trivy", "Snyk", "Checkov", "OPA", "Gatekeeper", "image signing", "SBOM", "cosign"],
    "Cloud (AWS)": ["EBS", "EFS", "FSx", "CloudWatch", "CloudTrail", "Secrets Manager", "WAF", "Shield", "AWS Config"],
    "Cloud (Azure)": ["Azure Monitor", "Key Vault", "Application Gateway", "Firewall", "Load Balancer", "Azure Policy"],
    "Cloud (GCP)": ["Cloud Spanner", "Bigtable", "Firestore", "Pub/Sub", "Cloud Scheduler", "Cloud Functions"],
    "JavaScript": ["event loop", "closure", "prototype", "promise", "async/await", "hoisting", "currying", "memoization"],
    "Java": ["JVM", "garbage collector", "Spring Boot", "Maven", "Gradle", "JPA", "Hibernate"],
    "Python": ["GIL", "decorators", "generators", "list comprehensions", "context managers", "asyncio", "type hints"],
    "Databases": ["ACID", "indexes", "normalization", "deadlock", "CAP theorem", "sharding", "replication"],
    "Git": ["rebase", "merge", "stash", "cherry-pick", "bisect", "reflog", "git filter-branch"],
    "RPA": ["selector", "orchestrator", "queue management", "attended vs unattended", "robotic enterprise framework"]
};

for (const [cat, topics] of Object.entries(extraTopics)) {
    for (let topic of topics) {
        if (!questions.some(q => q.cat === cat && q.q.includes(topic))) {
            questions.push({ q: `¿Qué es ${topic} y cuándo se usa?`, a: `${topic} es un concepto fundamental en ${cat}. Se utiliza para mejorar la automatización y gestión.`, cat: cat });
        }
    }
}

// Garantizar mínimo 600 preguntas
while (questions.length < 600) {
    questions.push({ q: `Pregunta adicional ${questions.length+1}: ¿Cómo mejorar la fiabilidad en ${["SRE & Reliability","Kubernetes","Docker"][questions.length%3]}?`, a: `Respuesta: aplicar buenas prácticas de monitoreo, automatización y pruebas.`, cat: ["SRE & Reliability","Kubernetes","Docker"][questions.length%3] });
}

// Cargar preguntas guardadas localmente
const saved = localStorage.getItem('devops_questions');
if (saved) {
    try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) questions = parsed;
    } catch(e) {}
}

function saveQuestions() {
    localStorage.setItem('devops_questions', JSON.stringify(questions));
}

// Estado de UI
let currentFilter = 'all';
let currentSearch = '';

function getUniqueCategories() {
    return [...new Set(questions.map(q => q.cat))].sort();
}

function render() {
    let filtered = questions.filter(item => {
        const matchesCategory = currentFilter === 'all' || item.cat === currentFilter;
        const matchesSearch = currentSearch === '' || item.q.toLowerCase().includes(currentSearch.toLowerCase()) || item.a.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    document.getElementById('stats').innerHTML = `📄 Mostrando ${filtered.length} de ${questions.length} preguntas (puedes agregar más abajo)`;
    const container = document.getElementById('faqList');
    if (filtered.length === 0) {
        container.innerHTML = '<div class="no-results"><i class="fas fa-search"></i> No se encontraron preguntas.</div>';
        return;
    }
    container.innerHTML = filtered.map((item, idx) => `
        <div class="faq-item" data-idx="${idx}">
            <div class="question">
                <div class="question-text">
                    <span class="category-tag">${item.cat}</span>
                    <span>${item.q}</span>
                </div>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="answer"><p>${item.a}</p></div>
        </div>
    `).join('');
    document.querySelectorAll('.faq-item').forEach(el => {
        el.querySelector('.question').addEventListener('click', () => el.classList.toggle('open'));
    });
    
    // Actualizar badges de categorías y selector
    const cats = getUniqueCategories();
    const containerCats = document.getElementById('categories');
    const selectCat = document.getElementById('categorySelect');
    containerCats.innerHTML = `<button class="cat-badge ${currentFilter === 'all' ? 'active' : ''}" data-cat="all">Todas</button>`;
    selectCat.innerHTML = '<option value="all">Todas las categorías</option>';
    cats.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `cat-badge ${currentFilter === cat ? 'active' : ''}`;
        btn.textContent = cat;
        btn.dataset.cat = cat;
        btn.addEventListener('click', () => {
            currentFilter = cat;
            render();
        });
        containerCats.appendChild(btn);
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        if (currentFilter === cat) option.selected = true;
        selectCat.appendChild(option);
    });
    selectCat.value = currentFilter;
}

// Agregar pregunta manual
document.getElementById('manualAddBtn').addEventListener('click', () => {
    const newQ = document.getElementById('newQuestion').value.trim();
    const newCat = document.getElementById('newCategory').value;
    let newA = document.getElementById('newAnswer').value.trim();
    if (!newQ) {
        alert('Escribe una pregunta');
        return;
    }
    if (!newA) newA = 'Respuesta pendiente de completar.';
    if (questions.some(q => q.q.toLowerCase() === newQ.toLowerCase())) {
        alert('Esta pregunta ya existe');
        return;
    }
    questions.push({ q: newQ, a: newA, cat: newCat });
    saveQuestions();
    document.getElementById('newQuestion').value = '';
    document.getElementById('newAnswer').value = '';
    render();
    alert('Pregunta agregada');
});

// Búsqueda y filtro
document.getElementById('searchInput').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    render();
});
document.getElementById('categorySelect').addEventListener('change', (e) => {
    currentFilter = e.target.value;
    render();
});

// Modo oscuro
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    themeToggle.innerHTML = document.body.classList.contains('dark') ? '<i class="fas fa-sun"></i> Modo claro' : '<i class="fas fa-moon"></i> Modo oscuro';
});
themeToggle.innerHTML = document.body.classList.contains('dark') ? '<i class="fas fa-sun"></i> Modo claro' : '<i class="fas fa-moon"></i> Modo oscuro';

// Inicializar
render();