pipeline {
    agent any

    environment {
        NODE_ENV = 'test'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code checked out from GitHub.'
            }
        }

        stage('Build') {
            steps {
                echo 'Installing dependencies and building application...'
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests...'
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                sh '''
                    mkdir -p deploy
                    cp -r src package.json deploy/
                    echo "Deployment completed successfully." > deploy/deployment.txt
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD pipeline completed successfully.'
        }
        failure {
            echo 'CI/CD pipeline failed. Check the console output.'
        }
        always {
            archiveArtifacts artifacts: 'deploy/**', allowEmptyArchive: true
        }
    }
}
