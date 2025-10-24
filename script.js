document.addEventListener('DOMContentLoaded', function() {
    const uploadLabels = document.querySelectorAll('.upload-label');
    
    uploadLabels.forEach(label => {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            label.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        ['dragenter', 'dragover'].forEach(eventName => {
            label.addEventListener(eventName, highlight, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            label.addEventListener(eventName, unhighlight, false);
        });
        
        function highlight() {
            this.classList.add('drag-over');
        }
        
        function unhighlight() {
            this.classList.remove('drag-over');
        }
        
        label.addEventListener('drop', handleDrop, false);
    });
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        const input = this.querySelector('.image-input');
        input.files = files;
        
        const sectionId = input.id.replace('image', '');
        const preview = document.getElementById(`preview${sectionId}`);
        
        if (files && files[0]) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                preview.innerHTML = `<img src="${e.target.result}" alt="تصویر آپلود شده">`;
                preview.style.display = 'block';
                preview.classList.add('upload-success');
                
                setTimeout(() => {
                    preview.classList.remove('upload-success');
                }, 600);
            }
            
            reader.readAsDataURL(files[0]);
        }
    }
    
    document.querySelectorAll('.image-input').forEach(input => {
        input.addEventListener('change', function(e) {
            const sectionId = this.id.replace('image', '');
            const preview = document.getElementById(`preview${sectionId}`);
            
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    preview.innerHTML = `<img src="${e.target.result}" alt="تصویر آپلود شده">`;
                    preview.style.display = 'block';
                    preview.classList.add('upload-success');
                    
                    setTimeout(() => {
                        preview.classList.remove('upload-success');
                    }, 600);
                }
                
                reader.readAsDataURL(this.files[0]);
            }
        });
    });
    
    document.querySelector('.submit-btn').addEventListener('click', function() {
        const sections = document.querySelectorAll('.upload-section');
        const formData = new FormData();
        let isValid = true;
        
        this.classList.add('processing');
        
        sections.forEach((section, index) => {
            const sectionNumber = index + 1;
            const imageInput = document.getElementById(`image${sectionNumber}`);
            const nameInput = section.querySelector('.name-input');
            const optionSelect = section.querySelector('.option-select');
            const numberInput = section.querySelector('.number-input');
            
            if(index === 0) {
                if(!imageInput.files[0] || !nameInput.value || !optionSelect.value || !numberInput.value) {
                    isValid = false;
                    section.style.animation = 'shake 0.5s';
                    
                    setTimeout(() => {
                        section.style.animation = '';
                    }, 500);
                }
            }
            
            if(imageInput.files[0]) {
                formData.append(`image${sectionNumber}`, imageInput.files[0]);
                formData.append(`name${sectionNumber}`, nameInput.value);
                formData.append(`option${sectionNumber}`, optionSelect.value);
                formData.append(`number${sectionNumber}`, numberInput.value);
            }
        });
        
        if(isValid) {
            setTimeout(() => {
                this.classList.remove('processing');
                
                const originalText = this.querySelector('.btn-text').textContent;
                this.querySelector('.btn-text').textContent = 'ارسال شد!';
                this.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
                
                setTimeout(() => {
                    this.querySelector('.btn-text').textContent = originalText;
                    this.style.background = 'linear-gradient(135deg, #3498db, #2ecc71)';
                }, 2000);
                
                console.log('اطلاعات برای ارسال آماده هستند');
            }, 1500);
        } else {
            setTimeout(() => {
                this.classList.remove('processing');
                alert('لطفا بخش اول را کامل پر کنید');
            }, 500);
        }
    });
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-5px); }
            40%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
});
document.addEventListener('DOMContentLoaded', function() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 5 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 20 + 10;
        particle.style.animationDuration = `${duration}s`;
        
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 5 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 20 + 10;
        particle.style.animationDuration = `${duration}s`;
        
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
});


document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('errorMessage');
        const correctPassword = "yaaa@zahraa";
    
    if(password === correctPassword) {
        localStorage.setItem('isLoggedIn', 'true');
        
        window.location.href = 'admin.html';
    } else {
        errorElement.textContent = 'رمز عبور وارد شده صحیح نمی‌باشد';
        errorElement.classList.add('show-error');
        
        document.querySelector('.login-container').style.animation = 'shake 0.5s';
        setTimeout(() => {
            document.querySelector('.login-container').style.animation = '';
        }, 500);
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-5px); }
        40%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

 document.addEventListener('DOMContentLoaded', function() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 5 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 20 + 10;
        particle.style.animationDuration = `${duration}s`;
        
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if(!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
    
    document.getElementById('category-filter').addEventListener('change', function() {
        const category = this.value;
        const items = document.querySelectorAll('.upload-item');
        
        items.forEach(item => {
            if(category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
    
    document.querySelectorAll('.category-folder').forEach(folder => {
        folder.addEventListener('click', function() {
            document.querySelectorAll('.category-folder').forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            const items = document.querySelectorAll('.upload-item');
            
            items.forEach(item => {
                if(item.dataset.category === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    document.getElementById('search-input').addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const items = document.querySelectorAll('.upload-item');
        
        items.forEach(item => {
            const name = item.querySelector('.user-name').textContent.toLowerCase();
            const phone = item.querySelector('.user-phone').textContent.toLowerCase();
            
            if(name.includes(searchTerm) || phone.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const item = this.closest('.upload-item');
            
            item.style.transform = 'scale(0.9)';
            item.style.opacity = '0';
            
            setTimeout(() => {
                item.remove();
            }, 300);
        });
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if(!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
    
    document.getElementById('category-filter').addEventListener('change', function() {
        const category = this.value;
        const items = document.querySelectorAll('.upload-item');
        
        items.forEach(item => {
            if(category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
    
    document.querySelectorAll('.category-folder').forEach(folder => {
        folder.addEventListener('click', function() {
            document.querySelectorAll('.category-folder').forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            const items = document.querySelectorAll('.upload-item');
            
            items.forEach(item => {
                if(item.dataset.category === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    document.getElementById('search-input').addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const items = document.querySelectorAll('.upload-item');
        
        items.forEach(item => {
            const name = item.querySelector('.user-name').textContent.toLowerCase();
            const phone = item.querySelector('.user-phone').textContent.toLowerCase();
            
            if(name.includes(searchTerm) || phone.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const item = this.closest('.upload-item');
            
            item.style.transform = 'scale(0.9)';
            item.style.opacity = '0';
            
            setTimeout(() => {
                item.remove();
            }, 300);
        });
    });
});



document.addEventListener('DOMContentLoaded', function() {
    const validStudentCodes = ['1234', '5678', '9012', '3456', '7890'];
    
    const studentCodeInput = document.getElementById('studentCode');
    const validateBtn = document.getElementById('validateBtn');
    const errorMessage = document.getElementById('errorMessage');
    const validationPage = document.getElementById('validationPage');
    const uploadPage = document.getElementById('uploadPage');
    
    validateBtn.addEventListener('click', function() {
        const enteredCode = studentCodeInput.value.trim();
        
        if (enteredCode.length !== 4) {
            showError('کد دانشجویی باید ۴ رقم باشد');
            return;
        }
        
        if (!/^\d+$/.test(enteredCode)) {
            showError('کد دانشجویی باید فقط شامل اعداد باشد');
            return;
        }
        
        if (validStudentCodes.includes(enteredCode)) {
            validationPage.style.display = 'none';
            uploadPage.style.display = 'block';
            
            setTimeout(() => {
                uploadPage.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        } else {
            showError('کد دانشجویی معتبر نیست');
        }
    });
    
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        
        studentCodeInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            studentCodeInput.style.animation = '';
        }, 500);
    }
    
    studentCodeInput.addEventListener('input', function() {
        errorMessage.classList.remove('show');
        
        this.value = this.value.replace(/\D/g, '').slice(0, 4);
    });
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-5px); }
            40%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
});




        document.addEventListener('DOMContentLoaded', function() {
            const inputs = document.querySelectorAll('.student-code-input input');
            const loginBtn = document.getElementById('login-btn');
            const loader = document.getElementById('loader');
            const uploadContainer = document.getElementById('upload-container');
            
            inputs.forEach((input, index) => {
                input.addEventListener('input', function() {
                    if (this.value.length === 1 && index < inputs.length - 1) {
                        inputs[index + 1].focus();
                    }
                });
                
                input.addEventListener('keydown', function(e) {
                    if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
                        inputs[index - 1].focus();
                    }
                });
            });
            
            loginBtn.addEventListener('click', function() {
                let code = '000000000000000';
                inputs.forEach(input => {
                    code += input.value;
                });
                
                if (code.length === 15 && /^\d+$/.test(code)) {
                    loader.classList.add('active');
                    
                    setTimeout(function() {
                        loader.classList.remove('active');
                        document.querySelector('.login-container').style.display = 'none';
                        uploadContainer.style.display = 'block';
                    }, 3000);
                } else {
                    alert('لطفاً کد دانشجویی 15 رقمی معتبر وارد کنید.');
                }
            });
            
            const imageInputs = document.querySelectorAll('.image-input');
            imageInputs.forEach(input => {
                const previewId = input.id.replace('image', 'preview');
                const preview = document.getElementById(previewId);
                const label = input.previousElementSibling;
                
                input.addEventListener('change', function() {
                    if (this.files && this.files[0]) {
                        const reader = new FileReader();
                        
                        reader.onload = function(e) {
                            preview.innerHTML = `<img src="${e.target.result}" alt="تصویر آپلود شده">`;
                            preview.style.display = 'block';
                            preview.classList.add('upload-success');
                        }
                        
                        reader.readAsDataURL(this.files[0]);
                    }
                });
                
                label.addEventListener('dragover', function(e) {
                    e.preventDefault();
                    label.classList.add('drag-over');
                });
                
                label.addEventListener('dragleave', function() {
                    label.classList.remove('drag-over');
                });
                
                label.addEventListener('drop', function(e) {
                    e.preventDefault();
                    label.classList.remove('drag-over');
                    
                    if (e.dataTransfer.files.length) {
                        input.files = e.dataTransfer.files;
                        const event = new Event('change');
                        input.dispatchEvent(event);
                    }
                });
            });
            
            document.querySelector('.submit-btn').addEventListener('click', function() {
                let isValid = true;
                const requiredFields = document.querySelectorAll('[required]');
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        field.style.borderColor = 'red';
                        isValid = false;
                        
                        setTimeout(() => {
                            field.style.borderColor = '#ddd';
                        }, 2000);
                    }
                });
                
                if (isValid) {
                    loader.classList.add('active');
                    loader.querySelector('.loader-text').textContent = 'در حال ارسال اطلاعات...';
                    
                    setTimeout(() => {
                        loader.classList.remove('active');
                        alert('اطلاعات با موفقیت ارسال شد!');
                        
                        // ریست فرم
                        document.querySelectorAll('.image-input').forEach(input => {
                            input.value = '';
                        });
                        document.querySelectorAll('.image-preview').forEach(preview => {
                            preview.style.display = 'none';
                            preview.innerHTML = '';
                        });
                        document.querySelectorAll('input, select').forEach(field => {
                            field.value = '';
                        });
                    }, 2000);
                } else {
                    alert('لطفاً تمام فیلدهای الزامی را پر کنید.');
                }
            });
            
            document.querySelectorAll('.number-input').forEach(input => {
                input.addEventListener('input', function() {
                    this.value = this.value.replace(/[^0-9]/g, '');
                });
            });
        });
    
        
        document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.querySelector('.hamburger');
            const navList = document.querySelector('.nav-list');
            
            hamburger.addEventListener('click', function() {
                this.classList.toggle('active');
                navList.classList.toggle('active');
            });
            
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function() {
                    if (window.innerWidth <= 992) {
                        hamburger.classList.remove('active');
                    }
                });
            });
        });


        document.addEventListener('DOMContentLoaded', function() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 20;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                const size = Math.random() * 5 + 3;
                particle.style.width = `${size}px`; 
                particle.style.height = `${size}px`;
                
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.top = `${Math.random() * 100}%`;
                
                const duration = Math.random() * 20 + 10;
                particle.style.animationDuration = `${duration}s`;
                
                particle.style.animationDelay = `${Math.random() * 5}s`;
                
                particlesContainer.appendChild(particle);
            }
        });



        class NewsSlider {
            constructor() {
                this.sliderTrack = document.getElementById('sliderTrack');
                this.prevBtn = document.getElementById('prevBtn');
                this.nextBtn = document.getElementById('nextBtn');
                this.dots = document.querySelectorAll('.dot');
                
                this.currentIndex = 0;
                this.cardWidth = 374; 
                this.cardsPerView = this.getCardsPerView();
                this.totalCards = 6;
                this.maxIndex = Math.max(0, this.totalCards - this.cardsPerView);
                
                this.init();
            }
            
            getCardsPerView() {
                const containerWidth = window.innerWidth;
                if (containerWidth >= 1200) return 3;
                if (containerWidth >= 768) return 2;
                return 1;
            }
            
            init() {
                this.updateSlider();
                this.bindEvents();
                this.updateButtons();
                
                window.addEventListener('resize', () => {
                    this.cardsPerView = this.getCardsPerView();
                    this.maxIndex = Math.max(0, this.totalCards - this.cardsPerView);
                    if (this.currentIndex > this.maxIndex) {
                        this.currentIndex = this.maxIndex;
                    }
                    this.updateSlider();
                    this.updateButtons();
                });
            }
            
            bindEvents() {
                this.nextBtn.addEventListener('click', () => this.nextSlide());
                this.prevBtn.addEventListener('click', () => this.prevSlide());
                
                this.dots.forEach((dot, index) => {
                    dot.addEventListener('click', () => this.goToSlide(index));
                });
                
                let startX = 0;
                let isDragging = false;
                
                this.sliderTrack.addEventListener('touchstart', (e) => {
                    startX = e.touches[0].clientX;
                    isDragging = true;
                });
                
                this.sliderTrack.addEventListener('touchmove', (e) => {
                    if (!isDragging) return;
                    e.preventDefault();
                });
                
                this.sliderTrack.addEventListener('touchend', (e) => {
                    if (!isDragging) return;
                    
                    const endX = e.changedTouches[0].clientX;
                    const diff = startX - endX;
                    
                    if (Math.abs(diff) > 50) {
                        if (diff > 0) {
                            this.nextSlide();
                        } else {
                            this.prevSlide();
                        }
                    }
                    
                    isDragging = false;
                });
            }
            
            updateSlider() {
                const translateX = -this.currentIndex * this.cardWidth;
                this.sliderTrack.style.transform = `translateX(${translateX}px)`;
                this.updateDots();
            }
            
            updateButtons() {
                this.prevBtn.disabled = this.currentIndex === 0;
                this.nextBtn.disabled = this.currentIndex >= this.maxIndex;
            }
            
            updateDots() {
                this.dots.forEach((dot, index) => {
                    if (index === this.currentIndex) {
                        dot.classList.add('active');
                        dot.classList.remove('bg-gray-300');
                        dot.classList.add('bg-blue-600');
                    } else {
                        dot.classList.remove('active');
                        dot.classList.remove('bg-blue-600');
                        dot.classList.add('bg-gray-300');
                    }
                });
            }
            
            nextSlide() {
                if (this.currentIndex < this.maxIndex) {
                    this.currentIndex++;
                    this.updateSlider();
                    this.updateButtons();
                }
            }
            
            prevSlide() {
                if (this.currentIndex > 0) {
                    this.currentIndex--;
                    this.updateSlider();
                    this.updateButtons();
                }
            }
            
            goToSlide(index) {
                if (index >= 0 && index <= this.maxIndex) {
                    this.currentIndex = index;
                    this.updateSlider();
                    this.updateButtons();
                }
            }
        }
        
        document.addEventListener('DOMContentLoaded', () => {
            new NewsSlider();
        });






document.addEventListener('DOMContentLoaded', function() {
    const supportBtn = document.querySelector('.support-btn');
    const supportContainer = document.querySelector('.support-container');
    
    supportBtn.addEventListener('click', function() {
        supportContainer.classList.toggle('active');
    });
    
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.floating-support')) {
            supportContainer.classList.remove('active');
        }
    });
    
    const sliderTrack = document.querySelector('.slider-track');
    let slideIndex = 0;
    
    function autoSlide() {
        if (sliderTrack) {
            slideIndex = (slideIndex + 1) % 5;
            sliderTrack.scrollTo({
                left: slideIndex * 95,
                behavior: 'smooth'
            });
        }
    }
    
    setInterval(autoSlide, 3000);
});



    // سیستم رمز برای پورتال مدیریتی
document.addEventListener('DOMContentLoaded', function() {
    const adminCard = document.querySelector('.command-card[data-admin="true"]');
    const correctPassword = "LO.NEZAJA2024-2025";
    const storageKey = "adminAccessGranted";
    
    // بررسی آیا قبلا دسترسی داده شده است
    if (localStorage.getItem(storageKey) === "true") {
        adminCard.classList.add('active');
        return;
    }
    
    // ایجاد مدال برای وارد کردن رمز
    function createPasswordModal() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            font-family: 'B Nazanin', Tahoma, sans-serif;
        `;
        
        modal.innerHTML = `
            <div style="background: white; padding: 30px; border-radius: 15px; text-align: center; max-width: 400px; width: 90%;">
                <h3 style="color: var(--primary-dark); margin-bottom: 20px; font-family: 'Parastoo';">ورود به پورتال مدیریتی</h3>
                <p style="color: var(--text-gray); margin-bottom: 20px;">لطفاً رمز عبور مدیریتی را وارد کنید:</p>
                <input type="password" id="adminPassword" style="width: 100%; padding: 12px; border: 2px solid var(--light-accent); border-radius: 8px; margin-bottom: 20px; font-family: 'B Nazanin'; text-align: center;" placeholder="رمز مدیریتی">
                <button id="submitPassword" style="background: var(--primary-dark); color: white; border: none; padding: 12px 30px; border-radius: 8px; cursor: pointer; font-family: 'B Nazanin'; margin: 5px;">تأیید</button>
                <button id="cancelPassword" style="background: var(--text-gray); color: white; border: none; padding: 12px 30px; border-radius: 8px; cursor: pointer; font-family: 'B Nazanin'; margin: 5px;">لغو</button>
                <p id="passwordError" style="color: red; margin-top: 10px; display: none;">رمز وارد شده صحیح نیست!</p>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        const passwordInput = document.getElementById('adminPassword');
        const submitBtn = document.getElementById('submitPassword');
        const cancelBtn = document.getElementById('cancelPassword');
        const errorMsg = document.getElementById('passwordError');
        
        // فوکوس روی input رمز
        setTimeout(() => passwordInput.focus(), 100);
        
        // رویداد تأیید رمز
        submitBtn.addEventListener('click', function() {
            checkPassword(passwordInput.value, modal);
        });
        
        // رویداد فشار دکمه Enter
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkPassword(passwordInput.value, modal);
            }
        });
        
        // رویداد لغو
        cancelBtn.addEventListener('click', function() {
            document.body.removeChild(modal);
        });
        
        // بستن مدال با کلیک خارج از آن
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }
    
    function checkPassword(password, modal) {
        const errorMsg = document.getElementById('passwordError');
        
        if (password === correctPassword) {
            // رمز صحیح است
            adminCard.classList.add('active');
            localStorage.setItem(storageKey, "true");
            document.body.removeChild(modal);
            
            // نمایش پیام موفقیت
            showSuccessMessage();
        } else {
            // رمز نادرست است
            errorMsg.style.display = 'block';
            document.getElementById('adminPassword').value = '';
            document.getElementById('adminPassword').focus();
        }
    }
    
    function showSuccessMessage() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #4CAF50;
            color: white;
            padding: 15px 30px;
            border-radius: 8px;
            z-index: 10001;
            font-family: 'B Nazanin';
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        message.textContent = 'دسترسی مدیریتی فعال شد!';
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            document.body.removeChild(message);
        }, 3000);
    }
    
    // ایجاد لینک مخفی برای باز کردن مدال رمز
    function createSecretAccessLink() {
        const secretLink = document.createElement('a');
        secretLink.href = '#';
        secretLink.innerHTML = '🔒';
        secretLink.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 30px;
            width: 40px;
            height: 40px;
            background: rgba(26, 58, 111, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
            font-size: 18px;
            z-index: 9998;
            opacity: 0.3;
            transition: opacity 0.3s;
        `;
        
        secretLink.addEventListener('mouseenter', function() {
            secretLink.style.opacity = '1';
        });
        
        secretLink.addEventListener('mouseleave', function() {
            secretLink.style.opacity = '0.3';
        });
        
        secretLink.addEventListener('click', function(e) {
            e.preventDefault();
            createPasswordModal();
        });
        
        document.body.appendChild(secretLink);
    }
    
    // فقط اگر دسترسی مدیریتی فعال نیست، لینک مخفی را ایجاد کن
    if (localStorage.getItem(storageKey) !== "true") {
        createSecretAccessLink();
    }
});