import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import { ResumeData } from '@/types/resume'

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', fontSize: 10, color: '#1a1a1a', lineHeight: 1.4 },
  name: { fontSize: 22, fontFamily: 'Helvetica-Bold', marginBottom: 6, color: '#1a1a1a' },
  contact: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20, color: '#555' },
  contactItem: { fontSize: 9 },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: '#2563eb', marginBottom: 6, paddingBottom: 3, borderBottomWidth: 1.5, borderBottomColor: '#2563eb', borderBottomStyle: 'solid' },
  expItem: { marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  roleText: { fontFamily: 'Helvetica-Bold', fontSize: 10.5 },
  companyText: { color: '#444', fontSize: 10, marginTop: 1 },
  dateText: { color: '#777', fontSize: 9 },
  bodyText: { marginTop: 3, color: '#333', fontSize: 9.5 },
  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  skill: { backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '3 7', borderRadius: 3, fontSize: 9 },
})

export function ResumePDF({ data }: { data: ResumeData }) {
  const { personalInfo: pi, experience, education, skills, summary } = data
  const contacts = [pi.email, pi.phone, pi.location, pi.linkedin, pi.github, pi.website].filter(Boolean)

  return (
    <Document title={data.title}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{pi.name || 'Your Name'}</Text>
        <View style={styles.contact}>
          {contacts.map((c, i) => (
            <Text key={i} style={styles.contactItem}>{i > 0 ? '· ' : ''}{c}</Text>
          ))}
        </View>
        {summary ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PROFESSIONAL SUMMARY</Text>
            <Text style={styles.bodyText}>{summary}</Text>
          </View>
        ) : null}
        {experience.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EXPERIENCE</Text>
            {experience.map(e => (
              <View key={e.id} style={styles.expItem}>
                <View style={styles.row}>
                  <Text style={styles.roleText}>{e.role}</Text>
                  <Text style={styles.dateText}>{e.startDate}{e.endDate ? ` – ${e.current ? 'Present' : e.endDate}` : ''}</Text>
                </View>
                <Text style={styles.companyText}>{e.company}</Text>
                {e.description ? <Text style={styles.bodyText}>{e.description}</Text> : null}
              </View>
            ))}
          </View>
        ) : null}
        {education.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EDUCATION</Text>
            {education.map(e => (
              <View key={e.id} style={styles.expItem}>
                <View style={styles.row}>
                  <Text style={styles.roleText}>{e.degree}</Text>
                  <Text style={styles.dateText}>{e.year}</Text>
                </View>
                <Text style={styles.companyText}>{e.school}{e.gpa ? ` · GPA: ${e.gpa}` : ''}</Text>
              </View>
            ))}
          </View>
        ) : null}
        {skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SKILLS</Text>
            <View style={styles.skillsWrap}>
              {skills.map(s => <Text key={s} style={styles.skill}>{s}</Text>)}
            </View>
          </View>
        ) : null}
      </Page>
    </Document>
  )
}
