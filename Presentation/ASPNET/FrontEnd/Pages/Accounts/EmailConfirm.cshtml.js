const App = {
    setup() {
        const state = Vue.reactive({
            isSubmitting: false,
        });

        const emailConfirmation = async (email, code) => {
            try {
                const response = await AxiosManager.get(`/Security/ConfirmEmail?email=${email}&code=${code}`, {});
                return response;
            } catch (error) {
                console.error('Error during emailConfirmation:', error);
                throw error;
            }
        }


        Vue.onMounted(async () => {
            try {
                state.isSubmitting = true;
                await new Promise(resolve => setTimeout(resolve, 300));

                const params = new URLSearchParams(window.location.search);
                const email = params.get('email');
                const code = params.get('code');

                if (email && code) {
                    const response = await emailConfirmation(email, code);
                    if (response.data.code === 200) {
                        Swal.fire({
                            icon: 'success',
                            title: i18n.t('emailConfirm.successTitle'),
                            text: i18n.t('common.redirecting'),
                            timer: 2000,
                            showConfirmButton: false
                        });
                        setTimeout(() => {
                            window.location.href = '/Accounts/Login';
                        }, 2000);
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: i18n.t('emailConfirm.failedTitle'),
                            text: response.data.message ?? i18n.t('common.checkData'),
                            confirmButtonText: i18n.t('common.tryAgain')
                        });
                    }
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: i18n.t('emailConfirm.failedTitle'),
                        text: i18n.t('emailConfirm.missing'),
                        confirmButtonText: i18n.t('common.tryAgain')
                    });
                }

            } catch (e) {
                console.error('page init error:', e);
            } finally {
                state.isSubmitting = false;
            }
        });

        return {
            state
        };
    }
};

Vue.createApp(App).mount('#app');

