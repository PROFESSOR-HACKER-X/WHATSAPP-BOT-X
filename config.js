<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Advanced Code Encryption Tool</title>
    <style>
        :root {
            --primary: #00ffaa;
            --secondary: #00aaff;
            --dark: #111;
            --darker: #080808;
            --light: #e0e0e0;
            --error: #ff5555;
        }
        
        body {
            background-color: #000;
            color: var(--primary);
            font-family: 'Fira Code', 'Courier New', monospace;
            margin: 0;
            padding: 20px;
            line-height: 1.6;
        }
        
        .container {
            max-width: 1000px;
            margin: 0 auto;
            background-color: var(--darker);
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 20px rgba(0, 255, 170, 0.1);
            border: 1px solid rgba(0, 255, 170, 0.2);
        }
        
        h1 {
            color: var(--secondary);
            text-align: center;
            padding-bottom: 10px;
            margin-bottom: 20px;
            border-bottom: 1px solid rgba(0, 170, 255, 0.3);
            font-weight: 300;
            letter-spacing: 1px;
        }
        
        .panel {
            display: flex;
            gap: 20px;
            margin-bottom: 20px;
        }
        
        .editor-panel, .result-panel {
            flex: 1;
        }
        
        .panel-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }
        
        .panel-title {
            font-size: 18px;
            color: var(--secondary);
        }
        
        textarea {
            width: 100%;
            height: 300px;
            background-color: var(--dark);
            color: var(--primary);
            border: 1px solid rgba(0, 255, 170, 0.2);
            padding: 15px;
            font-family: 'Fira Code', 'Courier New', monospace;
            font-size: 14px;
            resize: vertical;
            border-radius: 4px;
            line-height: 1.5;
            tab-size: 4;
        }
        
        textarea:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 2px rgba(0, 255, 170, 0.2);
        }
        
        .button-group {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            flex-wrap: wrap;
        }
        
        button {
            background-color: rgba(0, 170, 255, 0.1);
            color: var(--primary);
            border: 1px solid rgba(0, 170, 255, 0.3);
            padding: 10px 18px;
            cursor: pointer;
            font-family: 'Fira Code', 'Courier New', monospace;
            transition: all 0.3s;
            border-radius: 4px;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        button:hover {
            background-color: rgba(0, 170, 255, 0.2);
            color: var(--secondary);
            transform: translateY(-1px);
        }
        
        button:active {
            transform: translateY(0);
        }
        
        button i {
            font-size: 16px;
        }
        
        select, input {
            background-color: var(--dark);
            color: var(--primary);
            border: 1px solid rgba(0, 170, 255, 0.3);
            padding: 10px;
            font-family: 'Fira Code', 'Courier New', monospace;
            border-radius: 4px;
            min-width: 150px;
        }
        
        select:focus, input:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 2px rgba(0, 255, 170, 0.2);
        }
        
        .settings {
            background-color: var(--dark);
            padding: 15px;
            border-radius: 4px;
            margin-bottom: 20px;
            border: 1px solid rgba(0, 170, 255, 0.2);
        }
        
        .settings-row {
            display: flex;
            gap: 15px;
            margin-bottom: 10px;
            align-items: center;
        }
        
        .settings-label {
            min-width: 120px;
            color: var(--secondary);
        }
        
        .status {
            padding: 10px;
            border-radius: 4px;
            margin-top: 10px;
            display: none;
        }
        
        .status.success {
            background-color: rgba(0, 255, 170, 0.1);
            border: 1px solid rgba(0, 255, 170, 0.3);
            color: var(--primary);
            display: block;
        }
        
        .status.error {
            background-color: rgba(255, 85, 85, 0.1);
            border: 1px solid rgba(255, 85, 85, 0.3);
            color: var(--error);
            display: block;
        }
        
        .hidden {
            display: none;
        }
        
        @media (max-width: 768px) {
            .panel {
                flex-direction: column;
            }
            
            .button-group {
                flex-direction: column;
            }
            
            button {
                width: 100%;
                justify-content: center;
            }
        }
    </style>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
    <div class="container">
        <h1><i class="fas fa-lock"></i> Advanced Code Encryption Tool</h1>
        
        <div class="settings">
            <div class="settings-row">
                <div class="settings-label">Algorithm:</div>
                <select id="algorithm">
                    <option value="aes">AES-256 (Strongest)</option>
                    <option value="base64">Base64 (Basic)</option>
                    <option value="rot13">ROT13 (Caesar)</option>
                    <option value="xor">XOR (Custom Key)</option>
                </select>
            </div>
            
            <div class="settings-row" id="keyContainer">
                <div class="settings-label">Encryption Key:</div>
                <input type="password" id="encryptionKey" placeholder="Enter secret key" value="mySecretKey123">
            </div>
        </div>
        
        <div class="panel">
            <div class="editor-panel">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-code"></i> Input Code</div>
                </div>
                <textarea id="inputCode" placeholder="Enter your code here..."></textarea>
            </div>
            
            <div class="result-panel">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-lock"></i> Encrypted Result</div>
                </div>
                <textarea id="outputCode" readonly placeholder="Your encrypted/decrypted code will appear here..."></textarea>
            </div>
        </div>
        
        <div class="button-group">
            <button id="encryptBtn"><i class="fas fa-lock"></i> Encrypt Code</button>
            <button id="decryptBtn"><i class="fas fa-unlock"></i> Decrypt Code</button>
            <button id="copyBtn"><i class="far fa-copy"></i> Copy Result</button>
            <button id="downloadBtn"><i class="fas fa-download"></i> Download</button>
            <button id="clearBtn"><i class="fas fa-broom"></i> Clear All</button>
        </div>
        
        <div id="statusMessage" class="status hidden"></div>
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js"></script>
    <script>
        // Show/hide key input based on algorithm
        document.getElementById('algorithm').addEventListener('change', function() {
            const algorithm = this.value;
            const keyContainer = document.getElementById('keyContainer');
            
            if (algorithm === 'aes' || algorithm === 'xor') {
                keyContainer.style.display = 'flex';
            } else {
                keyContainer.style.display = 'none';
            }
        });
        
        // Initialize with correct key visibility
        document.getElementById('algorithm').dispatchEvent(new Event('change'));
        
        function showStatus(message, isError = false) {
            const statusElement = document.getElementById('statusMessage');
            statusElement.textContent = message;
            statusElement.className = isError ? 'status error' : 'status success';
            setTimeout(() => {
                statusElement.className = 'status hidden';
            }, 5000);
        }
        
        document.getElementById('encryptBtn').addEventListener('click', function() {
            const input = document.getElementById('inputCode').value;
            const algorithm = document.getElementById('algorithm').value;
            const key = document.getElementById('encryptionKey').value;
            let output = '';
            
            if (!input) {
                showStatus('Please enter code to encrypt', true);
                return;
            }
            
            try {
                switch(algorithm) {
                    case 'aes':
                        if (!key) {
                            showStatus('Encryption key is required for AES', true);
                            return;
                        }
                        output = CryptoJS.AES.encrypt(input, key).toString();
                        break;
                    case 'base64':
                        output = btoa(encodeURIComponent(input));
                        break;
                    case 'rot13':
                        output = input.replace(/[a-zA-Z]/g, function(c) {
                            return String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26);
                        });
                        break;
                    case 'xor':
                        if (!key) {
                            showStatus('Encryption key is required for XOR', true);
                            return;
                        }
                        output = xorEncrypt(input, key);
                        break;
                }
                
                document.getElementById('outputCode').value = output;
                showStatus('Code encrypted successfully!');
            } catch (e) {
                showStatus('Encryption failed: ' + e.message, true);
                console.error(e);
            }
        });
        
        document.getElementById('decryptBtn').addEventListener('click', function() {
            const input = document.getElementById('inputCode').value;
            const algorithm = document.getElementById('algorithm').value;
            const key = document.getElementById('encryptionKey').value;
            let output = '';
            
            if (!input) {
                showStatus('Please enter code to decrypt', true);
                return;
            }
            
            try {
                switch(algorithm) {
                    case 'aes':
                        if (!key) {
                            showStatus('Encryption key is required for AES', true);
                            return;
                        }
                        const bytes = CryptoJS.AES.decrypt(input, key);
                        output = bytes.toString(CryptoJS.enc.Utf8);
                        if (!output) {
                            throw new Error('Invalid key or corrupted data');
                        }
                        break;
                    case 'base64':
                        try {
                            output = decodeURIComponent(atob(input));
                        } catch (e) {
                            throw new Error('Invalid Base64 input');
                        }
                        break;
                    case 'rot13':
                        // ROT13 is its own inverse
                        output = input.replace(/[a-zA-Z]/g, function(c) {
                            return String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26);
                        });
                        break;
                    case 'xor':
                        if (!key) {
                            showStatus('Encryption key is required for XOR', true);
                            return;
                        }
                        output = xorEncrypt(input, key); // XOR is its own inverse
                        break;
                }
                
                document.getElementById('outputCode').value = output;
                showStatus('Code decrypted successfully!');
            } catch (e) {
                showStatus('Decryption failed: ' + e.message, true);
                console.error(e);
            }
        });
        
        function xorEncrypt(text, key) {
            return text.split('').map((char, index) => {
                const keyChar = key.charCodeAt(index % key.length);
                return String.fromCharCode(char.charCodeAt(0) ^ keyChar);
            }).join('');
        }
        
        document.getElementById('copyBtn').addEventListener('click', function() {
            const output = document.getElementById('outputCode');
            if (!output.value) {
                showStatus('No result to copy', true);
                return;
            }
            
            output.select();
            document.execCommand('copy');
            
            // Visual feedback
            const btn = document.getElementById('copyBtn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
            }, 2000);
            
            showStatus('Result copied to clipboard!');
        });
        
        document.getElementById('downloadBtn').addEventListener('click', function() {
            const output = document.getElementById('outputCode').value;
            if (!output) {
                showStatus('No result to download', true);
                return;
            }
            
            const algorithm = document.getElementById('algorithm').value;
            const extension = algorithm === 'aes' ? 'aes' : 'txt';
            const filename = `encrypted_code.${extension}`;
            
            const blob = new Blob([output], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            showStatus(`File downloaded as ${filename}`);
        });
        
        document.getElementById('clearBtn').addEventListener('click', function() {
            document.getElementById('inputCode').value = '';
            document.getElementById('outputCode').value = '';
            showStatus('Cleared all inputs');
        });
    </script>
</body>
</html>