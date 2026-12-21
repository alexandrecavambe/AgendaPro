document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form-wizard');
    const progress = form.querySelector('.progress');
    const stepsContainer = form.querySelector('.steps-container');
    const steps = form.querySelectorAll('.step');
    const stepsIndicators = form.querySelectorAll('.progress-container li');

    const prevButton = form.querySelector('.prev-btn');
    const nextButton = form.querySelector('.next-btn');
    const submitButton = form.querySelector('.submit-btn');

    const menuPrincipal = document.querySelector('.menu-principal');
    const botaoMenu = document.querySelector('.botao-menu');

    //   abrir e fechar menu
    botaoMenu.addEventListener('click', () => {
        menuPrincipal.classList.toggle('active');
    });
    document.documentElement.style.setProperty('--steps', stepsIndicators.length);

    let currentStep = 0;

    const updateButton = () => {
        prevButton.hidden = currentStep === 0;
        nextButton.hidden = currentStep >= stepsIndicators.length - 1;
        submitButton.hidden = !nextButton.hidden;
    };

    const updateProgress = () => {
        const width = currentStep / (stepsIndicators.length - 1);

        progress.style.transform = `scaleX(${width})`;

        stepsIndicators.forEach((indicator, index) => {
            indicator.classList.toggle('current', currentStep === index);
            indicator.classList.toggle('done', currentStep > index);
        });

        steps.forEach((step, index) => {
            step.style.transform = `translateX(-${currentStep * 100}%)`;
            step.classList.toggle('current', currentStep === index);
        });

        updateButton();

        requestAnimationFrame(() => {
            const activeStep = steps[currentStep];

            stepsContainer.style.height = `${activeStep.getBoundingClientRect().height}px`;
        });
    };

    const isValidStep = () => {
        const fields = steps[currentStep].querySelectorAll('input, textarea');

        return [...fields].every((field) => field.reportValidity());
    };

    // Abrir modal
    const openModais = document.querySelectorAll('.open-modal');

    openModais.forEach((openModal) => {
        openModal.addEventListener('click', () => {
            const modalId = openModal.getAttribute('data-modal');
            const modal = document.getElementById(modalId);

            modal.showModal();

            requestAnimationFrame(() => {
                updateProgress();
            });
        });
    });

    // Fechar modal
    const closeModais = document.querySelectorAll('.close-modal');

    closeModais.forEach((closeModal) => {
        closeModal.addEventListener('click', () => {
            const modalId = closeModal.getAttribute('data-modal');
            const modal = document.getElementById(modalId);

            modal.close();
        });
    });

    // Navegação ao focar campos de outras etapas
    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach((input) => {
        input.addEventListener('focus', (e) => {
            const focusedElement = e.target;

            const focusedStep = [...steps].findIndex((step) => step.contains(focusedElement));

            if (focusedStep !== -1 && focusedStep !== currentStep) {
                if (!isValidStep()) return;

                currentStep = focusedStep;
                updateProgress();

                stepsContainer.scrollTop = 0;
                stepsContainer.scrollLeft = 0;
            }
        });
    });

    // Submissão do formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!form.checkVisibility()) return;

        const formData = new FormData(form);

        console.log(Object.fromEntries(formData));

        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';

        setTimeout(() => {
            document.querySelector('.completed').hidden = false;
        });
    });

    // Botão anterior
    prevButton.addEventListener('click', (e) => {
        e.preventDefault();

        if (currentStep > 0) {
            currentStep--;
            updateProgress();
        }
    });

    // Botão próximo
    nextButton.addEventListener('click', (e) => {
        e.preventDefault();

        if (!isValidStep()) return;

        if (currentStep < stepsIndicators.length - 1) {
            currentStep++;
            updateProgress();
        }
    });
});
