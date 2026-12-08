pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Test') {
            steps {
                bat 'npx vitest run --passWithNoTests'
            }
        }

        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }
    }

    post {
        success {
            archiveArtifacts artifacts: 'dist/**/*', allowEmptyArchive: true
            echo 'Build succeeded! Production bundle created in dist/.'
        }
        failure {
            echo 'Build failed. Check Console Output for details.'
        }
    }
}
