pipeline {
    agent any

    environment {
        IMAGE_NAME = "phani/todo-app"
        DOCKERHUB_CREDS = credentials('dockerhub-creds')
        EC2_USER = "ec2-user"
        EC2_HOST = "13.233.xx.xx"
    }

    stages {

        stage('Checkout Code') {
            steps {
                git 'https://github.com/your-org/todo-app.git'
            }
        }

        stage('Build App') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME:latest .'
            }
        }

        stage('Push Docker Image') {
            steps {
                sh '''
                  echo $DOCKERHUB_CREDS_PSW | docker login -u $DOCKERHUB_CREDS_USR --password-stdin
                  docker push $IMAGE_NAME:latest
                '''
            }
        }

        stage('Deploy to EC2') {
            steps {
                sshagent(['ec2-ssh-key']) {
                    sh '''
                      ssh -o StrictHostKeyChecking=no $EC2_USER@$EC2_HOST << EOF
                        docker pull $IMAGE_NAME:latest
                        docker stop todo || true
                        docker rm todo || true
                        docker run -d --name todo -p 80:3000 $IMAGE_NAME:latest
                      EOF
                    '''
                }
            }
        }
    }

    post {
        success {
            echo "🎉 Deployment Successful!"
        }
        failure {
            echo "❌ Deployment Failed"
        }
    }
}
