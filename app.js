let score = 0;

AFRAME.registerComponent('quiz-manager', {
    init: function () {
        const options = document.querySelectorAll('.option');
        const restartBtn = document.querySelector('.restart-btn');
        
        options.forEach(option => {
            // Add visual feedback for hover
            option.addEventListener('mouseenter', function () {
                this.setAttribute('color', '#3d83ad');
            });
            option.addEventListener('mouseleave', function () {
                this.setAttribute('color', '#2b5e7d');
            });

            // Handle click
            option.addEventListener('click', function () {
                const isCorrect = this.getAttribute('data-correct') === 'true';
                const nextPanelId = this.getAttribute('data-next');
                
                if (isCorrect) {
                    score++;
                    this.setAttribute('color', '#4caf50'); // Green for correct
                } else {
                    this.setAttribute('color', '#f44336'); // Red for incorrect
                }

                // Wait a moment before switching panel
                setTimeout(() => {
                    // Hide current panel
                    this.parentNode.parentNode.setAttribute('visible', 'false');
                    
                    // Show next panel
                    const nextPanel = document.getElementById(nextPanelId);
                    if (nextPanel) {
                        nextPanel.setAttribute('visible', 'true');
                    }

                    // If it's the result panel, update the score text
                    if (nextPanelId === 'result') {
                        const scoreText = document.getElementById('score-text');
                        scoreText.setAttribute('value', `Quiz Completato!\nPunteggio: ${score}/2`);
                    }
                }, 800);
            });
        });

        if (restartBtn) {
            restartBtn.addEventListener('mouseenter', function () {
                this.setAttribute('color', '#ff7043');
            });
            restartBtn.addEventListener('mouseleave', function () {
                this.setAttribute('color', '#ff5722');
            });

            restartBtn.addEventListener('click', function () {
                score = 0;
                document.getElementById('result').setAttribute('visible', 'false');
                document.getElementById('q1').setAttribute('visible', 'true');
                
                // Reset colors
                options.forEach(opt => {
                    opt.setAttribute('color', '#2b5e7d');
                });
            });
        }

        // Debugging for image loading
        const classroomImg = document.getElementById('classroom');
        if (classroomImg) {
            classroomImg.addEventListener('error', function() {
                console.error("Errore nel caricamento dell'immagine 360: ", classroomImg.src);
                alert("Errore nel caricamento dell'immagine: " + classroomImg.src + "\nAssicurati di usare un server locale (es. Live Server).");
            });
            classroomImg.addEventListener('load', function() {
                console.log("Immagine 360 caricata con successo.");
            });
        }
    }
});

// Attach the component to the scene after it loads
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('a-scene').setAttribute('quiz-manager', '');
});
