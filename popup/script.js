document.addEventListener("DOMContentLoaded", async () => {
    const divs = document.querySelectorAll('div');
    const loading = document.querySelector('h1');
    const ip = document.querySelector('.ip');
    const type = document.querySelector('.type');
    const flag = document.querySelector('.flag');

    loading.style.display = '';
    divs.forEach(e => e.classList.add('hidden'));

    try {
        const response = await fetch('https://ipwho.is', {
            cache: "no-store",
            signal: AbortSignal.timeout(5000)
        });

        const text = await response.text();
        const json = JSON.parse(text);

        if (response.ok) {
            ip.textContent = json['ip'];
            type.textContent = json['type'];
            flag.src = json['flag']['img'];

            loading.style.display = 'none';
            divs.forEach(e => e.classList.remove('hidden'));
        } else {
            loading.textContent = text;
        }
    } catch (e) {
        loading.textContent = e.name === 'TimeoutError' ? 'Timeout expired.' : 'Internal server error.';
    }
})