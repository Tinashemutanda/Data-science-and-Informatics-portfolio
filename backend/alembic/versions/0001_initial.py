"""Initial portfolio tables."""
from alembic import op
import sqlalchemy as sa
revision='0001_initial'
down_revision=None
branch_labels=None
depends_on=None
def upgrade():
    op.create_table('projects',sa.Column('id',sa.Integer,primary_key=True),sa.Column('slug',sa.String(120),nullable=False),sa.Column('title',sa.String(200),nullable=False),sa.Column('summary',sa.Text,nullable=False),sa.Column('methods',sa.JSON,nullable=False),sa.Column('repository_url',sa.String(500)),sa.Column('demo_url',sa.String(500)),sa.Column('published',sa.Boolean,nullable=False))
    op.create_index('ix_projects_slug','projects',['slug'],unique=True)
    op.create_table('case_studies',sa.Column('id',sa.Integer,primary_key=True),sa.Column('project_id',sa.Integer,sa.ForeignKey('projects.id'),nullable=False),sa.Column('problem',sa.Text,nullable=False),sa.Column('method',sa.Text,nullable=False),sa.Column('evaluation',sa.Text,nullable=False),sa.Column('limitations',sa.Text,nullable=False))
    op.create_table('skills',sa.Column('id',sa.Integer,primary_key=True),sa.Column('name',sa.String(100),nullable=False,unique=True),sa.Column('category',sa.String(100),nullable=False),sa.Column('evidence',sa.Text))
    op.create_table('experiment_logs',sa.Column('id',sa.Integer,primary_key=True),sa.Column('demo',sa.String(100),nullable=False),sa.Column('input_summary',sa.JSON,nullable=False),sa.Column('output_summary',sa.JSON,nullable=False),sa.Column('duration_ms',sa.Float,nullable=False),sa.Column('created_at',sa.DateTime(timezone=True),nullable=False))
def downgrade():
    for table in ['experiment_logs','skills','case_studies','projects']: op.drop_table(table)
