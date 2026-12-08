pipeline {
    agent any

    tools {
        nodejs 'node'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npx vitest run --passWithNoTests'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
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
