const App = {
    setup() {
        const state = Vue.reactive({
            email: '',
            password: '',
            isSubmitting: false,
            errors: {
                email: '',
                password: ''
            }
        });

        const validateForm = () => {
            state.errors.email = '';
            state.errors.password = '';
            let isValid = true;

            if (!state.email) {
                state.errors.email = i18n.t('login.emailRequired');
                isValid = false;
            } else if (!/\S+@\S+\.\S+/.test(state.email)) {
                state.errors.email = i18n.t('login.invalidEmail');
                isValid = false;
            }

            if (!state.password) {
                state.errors.password = i18n.t('login.passwordRequired');
                isValid = false;
            } else if (state.password.length < 6) {
                state.errors.password = i18n.t('login.passwordMin');
                isValid = false;
            }

            return isValid;
        };

        const handleSubmit = async () => {

            try {
                state.isSubmitting = true;
                await new Promise(resolve => setTimeout(resolve, 300));

                if (!validateForm()) {
                    return;
                }

                const response = await AxiosManager.post('/Security/Login', {
                    email: state.email,
                    password: state.password
                });

                if (response.data.code === 200) {
                    StorageManager.saveLoginResult(response.data);
                    Swal.fire({
                        icon: 'success',
                        title: i18n.t('login.successTitle'),
                        text: i18n.t('common.redirecting'),
                        timer: 2000,
                        showConfirmButton: false
                    });

                    setTimeout(() => {
                        window.location.href = '/Profiles/MyProfile';
                    }, 2000);
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: i18n.t('login.failedTitle'),
                        text: response.data.message || i18n.t('login.invalidCredentials'),
                        confirmButtonText: i18n.t('common.tryAgain')
                    });
                }
            } catch (error) {
                Swal.fire({
                    icon: 'error',
                    title: i18n.t('common.errorTitle'),
                    text: error.response?.data?.message || i18n.t('common.pleaseTryAgain'),
                    confirmButtonText: i18n.t('common.ok')
                });
            } finally {
                state.isSubmitting = false;
            }
        };

        return {
            state,
            handleSubmit
        };
    }
};

Vue.createApp(App).mount('#app');