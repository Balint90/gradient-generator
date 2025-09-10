$(function() {
    const preview = $('#gradient-preview');
    const angleInput = $('#angle');
    const angleValue = $('#angle-value');
    const codeOutput = $('#gradient-code');
    const colorControlsContainer = $('#color-controls-container');
    const addColorBtn = $('#add-color');

    let colors = [
        { id: Date.now(), color: '#0000ff', stop: 0, alpha: 100 }, // Alpha is now 0-100
        { id: Date.now() + 1, color: '#ff0000', stop: 100, alpha: 100 } // Alpha is now 0-100
    ];

    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        // Convert alpha from 0-100 scale to 0-1 scale for CSS
        const alphaCss = alpha / 100;
        return `rgba(${r}, ${g}, ${b}, ${alphaCss})`;
    }

    function updateGradient() {
        const angle = angleInput.val();
        const colorStops = colors.map(c => `${hexToRgba(c.color, c.alpha)} ${c.stop}%`).join(', ');
        const gradient = `linear-gradient(${angle}deg, ${colorStops})`;

        preview.css('background', gradient);
        angleValue.text(angle);
        codeOutput.text(`background: ${gradient};`);
    }

    function renderControls() {
        colorControlsContainer.empty();
        colors.forEach((color, index) => {
            const row = $(`
                <div class="color-control-row" data-id="${color.id}">
                    <input type="color" class="form-control form-control-color color-input" value="${color.color}">
                    
                    <div class="d-flex align-items-center gap-2">
                        <div style="width: 200px;">
                            <label class="form-label mb-0">Pozíció:</label>
                            <input type="range" class="form-range stop-slider" min="-100" max="200" value="${color.stop}">
                        </div>
                        <div class="input-group" style="width: 110px;">
                            <input type="number" class="form-control stop-number-input" value="${color.stop}">
                            <span class="input-group-text">%</span>
                        </div>
                    </div>
                    
                    <div class="d-flex align-items-center gap-2">
                        <div class="short-slider-container">
                            <label class="form-label mb-0">Átlátszatlanság:</label>
                            <input type="range" class="form-range alpha-slider" min="0" max="100" step="1" value="${color.alpha}">
                        </div>
                        <div class="input-group" style="width: 110px;">
                            <input type="number" class="form-control alpha-number-input" value="${color.alpha}" min="0" max="100" step="1">
                            <span class="input-group-text">%</span>
                        </div>
                    </div>

                    <div class="ms-auto">
                        <button class="btn btn-sm btn-secondary move-up"><i class="bi bi-arrow-up"></i></button>
                        <button class="btn btn-sm btn-secondary move-down"><i class="bi bi-arrow-down"></i></button>
                        <button class="btn btn-sm btn-danger remove-color"><i class="bi bi-trash"></i></button>
                    </div>
                </div>
            `);
            
            row.find('.move-up').prop('disabled', index === 0);
            row.find('.move-down').prop('disabled', index === colors.length - 1);
            row.find('.remove-color').prop('disabled', colors.length <= 2);

            colorControlsContainer.append(row);
        });
        updateGradient();
    }

    // Event Delegation
    colorControlsContainer.on('input', '.color-input', function() {
        const id = $(this).closest('.color-control-row').data('id');
        const color = colors.find(c => c.id === id);
        if (color) {
            color.color = $(this).val();
            updateGradient();
        }
    });

    colorControlsContainer.on('input', '.stop-slider, .stop-number-input', function() {
        const row = $(this).closest('.color-control-row');
        const id = row.data('id');
        const color = colors.find(c => c.id === id);
        const value = $(this).val();
        if (color) {
            color.stop = value;
            row.find('.stop-slider').val(value);
            row.find('.stop-number-input').val(value);
            updateGradient();
        }
    });

    colorControlsContainer.on('input', '.alpha-slider, .alpha-number-input', function() {
        const row = $(this).closest('.color-control-row');
        const id = row.data('id');
        const color = colors.find(c => c.id === id);
        const value = $(this).val();
        if (color) {
            // Clamp value between 0 and 100
            const clampedValue = Math.max(0, Math.min(100, value));
            color.alpha = clampedValue;
            row.find('.alpha-slider').val(clampedValue);
            row.find('.alpha-number-input').val(clampedValue);
            updateGradient();
        }
    });

    colorControlsContainer.on('click', '.remove-color', function() {
        const id = $(this).closest('.color-control-row').data('id');
        colors = colors.filter(c => c.id !== id);
        renderControls();
    });

    colorControlsContainer.on('click', '.move-up', function() {
        const id = $(this).closest('.color-control-row').data('id');
        const index = colors.findIndex(c => c.id === id);
        if (index > 0) {
            [colors[index - 1], colors[index]] = [colors[index], colors[index - 1]];
            renderControls();
        }
    });

    colorControlsContainer.on('click', '.move-down', function() {
        const id = $(this).closest('.color-control-row').data('id');
        const index = colors.findIndex(c => c.id === id);
        if (index < colors.length - 1) {
            [colors[index], colors[index + 1]] = [colors[index + 1], colors[index]];
            renderControls();
        }
    });

    angleInput.on('input', updateGradient);

    addColorBtn.on('click', function() {
        const lastStop = colors.length > 0 ? colors[colors.length - 1].stop : 100;
        colors.push({ id: Date.now(), color: '#ffffff', stop: Number(lastStop) + 10, alpha: 100 });
        renderControls();
    });

    renderControls();
});